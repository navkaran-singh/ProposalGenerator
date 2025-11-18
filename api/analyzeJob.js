// /api/analyze-job.js
import ollama from "ollama";

function extractJson(text) {
  // Match the first valid JSON object in the output
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) throw new Error("No JSON object found in AI output");
  return JSON.parse(match[0]);
}

export default async function handler(req, res) {
  const { jobDesc } = req.body;

  if (!jobDesc) {
    return res.status(400).json({ error: "jobDesc is required" });
  }

  console.log("inside handler function2");

  const analysisPrompt = `
You are a highly cautious and business-savvy virtual assistant for a successful freelancer.

**Your Goal:**
Your primary goal is to protect the freelancer's time and resources. You must analyze a potential client's job description to help the freelancer make two critical decisions:
1.  Is this job a high-quality opportunity worth pursuing?
2.  What are the most critical points to address if they decide to apply?

**The Task:**
Analyze the job description provided below, which is delimited by triple quotes.

Job Description:
"""
${jobDesc}
"""

**Your Analysis and Output Format:**
You must provide your analysis ONLY as a valid JSON object. Do not include any introductory text, explanations, or markdown formatting outside of the JSON structure.

The JSON object must adhere to the following schema:
{
  "keywords": [
    // Extract an array of the top 5-7 keywords that are essential for qualifying for the job and estimating its scope.
  ],
  "red_flags": [
    // Identify potential "red flags" that might indicate financial risk, scope creep, poor communication, or a difficult client relationship.
    // If no significant red flags are found, you MUST return an empty array [].
    // Each flag object should have the following structure:
    {
      "flag": "A short title for the identified risk (e.g., 'Scope Creep Potential')",
      "reason": "A brief, neutral explanation of why this element is a potential risk to the freelancer."
    }
  ]
}
`;

  try {
    const response = await ollama.chat({
      model: "llama3.1:8b", // change to your installed local model
      messages: [{ role: "user", content: analysisPrompt }],
    });

    const aiOutput = response.message?.content || "";

    try {
      const jsonData = extractJson(aiOutput);
      console.log("Json data is " + jsonData);
      res.status(200).json(jsonData);
    } catch (err) {
      console.error("JSON parse error:", err, "Output:", aiOutput);
      res
        .status(500)
        .json({ error: "Failed to parse AI response", raw: aiOutput });
    }
  } catch (error) {
    console.error("Ollama API error:", error);
    res.status(500).json({ error: "AI request failed" });
  }
}
