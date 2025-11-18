// /api/generate-proposal.js

// Import necessary SDKs
import { GoogleGenerativeAI } from "@google/generative-ai";
import fetch from "node-fetch"; // For calling Ollama

// --- AI HELPER FUNCTIONS ---

/**
 * Calls a local Ollama model.
 */
async function callOllama(prompt) {
  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "llama3.1:8b", // Note: This model may struggle with complex JSON-only responses.
      prompt: prompt,
      stream: false,
    }),
  });
  const data = await response.json();
  return data.response;
}

/**
 * Calls the Google Gemini API.
 */
async function callGemini(prompt) {
  if (prompt.startsWith("You"))
    console.log("2nd and final ai call to generate proposal");

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  // const models = await genAI.listModels();
  // console.log(models);

  // ✅ Use v1 model names
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  // You can pass plain text
  const result = await model.generateContent(prompt);

  return result.response.text();
}

/**
 * STEP 1: AI-powered Classifier
 * This function analyzes the job description to extract reliable parameters.
 * It's more robust than keyword matching.
 */
async function getProposalParamsFromAI(jobDescription) {
  console.log("1st ai call to understand job requirements");
  const prompt = `
    Analyze the following job description and return a JSON object with the specified schema.
    Your response MUST be ONLY the JSON object, with no extra text or markdown.

    Job Description: """${jobDescription}"""

    JSON Schema:
    {
      "tone": "concise" | "professional and enthusiastic" | "formal" | "professional",
      "wordMax": number,
      "projectCount": number,
      "paragraphCount": number | null,
      "technicalKeywords": string[]
    }

    Instructions for determining values:
    - **HIGHEST PRIORITY**: First, scan the job description for explicit length constraints (e.g., "300 words", "2 paragraphs"). If found, these override all other rules. Set 'wordMax' and 'paragraphCount' to these explicit values. If a minimum word count is given (e.g., "at least 300 words"), set wordMax to a slightly higher number (e.g., 350). If no paragraph count is mentioned, set paragraphCount to null.

    - If no explicit length is found, then apply the following rules:
    - If the job asks for a "one-liner", "brief", or "short" proposal, set tone to "concise" and wordMax to 80.
    - If the job mentions "startup", "mvp", "fast-paced", "agile", set tone to "professional and enthusiastic" and wordMax to 200. // CHANGED from 'energetic'
    - If the job mentions "enterprise", "HIPAA", "compliance", "regulated", set tone to "formal" and wordMax to 500.
    - If none of the above apply, use "professional" and a wordMax of 300.
    - If the job asks for a "portfolio", "examples", or "case studies", set projectCount to 2, otherwise set it to 1.
    - Extract any specific technologies mentioned into the technicalKeywords array.
    `;

  const jsonString = await callGemini(prompt);
  const cleanedJsonString = jsonString.replace(/```json|```/g, "").trim();
  return JSON.parse(cleanedJsonString);
}

// --- MAIN API ENDPOINT ---

export default async function generateProposal(req, res) {
  try {
    const { fullName, title, bio, skills, projects, unique } =
      req.body?.user || {};
    const job_description = req.body.description;
    console.log("Beginning to generate proposal");

    const projectsString = projects
      .map(
        (p) =>
          `• ${p.title}${p.description ? ` - ${p.description}` : ""}${
            p.outcome ? ` (Outcome: ${p.outcome})` : ""
          }`
      )
      .join("\n");

    // --- STEP 1: Get structured parameters from the AI Classifier (This part is unchanged) ---
    const params = await getProposalParamsFromAI(job_description);

    // --- STEP 2: Use the reliable params and full user data to generate the proposal ---
    // --- replace the existing finalPrompt assignment with this one ---
    // This is inside your main export default async function generateProposal

    // This is inside your main export default async function generateProposal
    const finalPrompt = `
// --- THE STRATEGIC BRIEFING ---

**1. PERSONA:** You are a world-class proposal strategist. Your writing is persuasive, confident, and highly customized. You exist to make the freelancer look like the only possible choice for the job.

**2. THE MISSION:** Your goal is to generate a single JSON object containing a proposal that will get the freelancer hired. The proposal must be expertly crafted by weaving the freelancer's unique profile into the specific needs of the job description.

**3. CRITICAL DIRECTIVES (Non-negotiable Rules):**
   - **No Hallucinations:** You are FORBIDDEN from mentioning any skills, experiences, or projects that are not explicitly listed in the freelancer's data. Do not hedge ("I have other similar projects..."), invent, or allude to work not provided. This is the most important rule.
   - **Strict JSON Output:** You MUST output ONLY a single, valid JSON object. No extra text, no markdown wrappers like \`\`\`json.
   - **Obey All Constraints:** You must strictly adhere to every constraint passed in the 'constraints' object of the Input Data below.

**4. THE STRATEGIC PLAN (Your Thought Process):**
   a. **Analyze the Client:** Read the job description to understand the client's explicit needs (e.g., "need an MVP") and implicit needs (e.g., "rapid iteration" means they value speed and communication).
   b. **Analyze the Freelancer:** Review the freelancer's entire profile: their 'bio' provides their story, 'unique' is their superpower, 'skills' are their tools, and 'projects' are their proof.
   c. **Find the "Golden Thread":** Synthesize a unique angle that connects the freelancer's profile to the client's needs. For a travel MVP, the thread might be the freelancer's passion for user-centric design combined with their proven ability to build scalable backends.
   d. **Draft the Proposal:** Write the 'proposalText' following the "Golden Thread" you identified. Structure it with the requested number of paragraphs, separated by "\\n\\n". Each paragraph must serve a purpose. Ensure the final sentence before the sign-off is a confident call-to-action, and that the sign-off itself is on a new line.

**5. INPUT DATA:**
{
  "freelancer": {
    "name": "${fullName}",
    "title": "${title}",
    "bio": """${bio}""",
    "unique": "${unique}",
    "skills": ["${skills.join('", "')}"],
    "projects": """${projectsString}"""
  },
  "job": {
    "description": """${job_description}"""
  },
  "constraints": {
    "tone": "${params.tone}",
    "wordMax": ${params.wordMax},
    "projectCount": ${params.projectCount},
    "paragraphCount": ${params.paragraphCount},
    "technicalKeywords": ["${params.technicalKeywords.join('", "')}"]
  }
}

**6. OUTPUT FORMAT (JSON ONLY):**
{
  "proposalText": "string"
}

// --- END OF BRIEFING ---
Execute the mission. Generate the JSON object now.
`;

    let generatedText;
    if (process.env.NODE_ENV !== "development") {
      generatedText = await callOllama(finalPrompt);
    } else {
      generatedText = await callGemini(finalPrompt);
    }

    // Clean and parse the final response to extract the proposal text
    const cleanedJsonResponse = generatedText
      .replace(/```json|```/g, "")
      .trim();
    const jsonResponse = JSON.parse(cleanedJsonResponse);
    const proposal = jsonResponse.proposalText;
    console.log("Proposal generated");
    res.status(200).json({ proposal: proposal });
  } catch (error) {
    console.error("An error occurred in generateProposal:", error);
    res
      .status(500)
      .json({ error: "Failed to generate proposal.", details: error.message });
  }
}
