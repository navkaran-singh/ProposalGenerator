import express from "express";
import cors from "cors";
import verifyToken from "./verifyToken.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/UserModel.js";
import handler from "./analyzeJob.js";
import generateProposal from "./generateProposal.js";

dotenv.config(); // to access .env file

const app = express();

const corsOptions = {
  origin: "http://localhost:5173", // specify your frontend origin
  credentials: true, // enable credentials (cookies, authorization headers, etc.)
};
app.use(cors(corsOptions)); // use CORS with the specified options -> to make requests bw different ports
app.use(express.json());

app.post("/train", verifyToken, async (req, res) => {
  console.log("User info:", req.user); // contains uid, email, etc.
  const firebaseUid = req.user.user_id;
  console.log("Data from frontend:", req.body);
  const { fullName, title, bio, skills, projects, unique, tone } = req.body;

  try {
    const user = new User({
      fullName,
      title,
      bio,
      skills,
      projects,
      unique,
      tone,
      firebaseUid,
    });
    await user.save();
  } catch (error) {
    return res.status(400).json({ err: error.message });
  }
  res.send("/train working");
});

app.get("/fetch", verifyToken, async (req, res) => {
  const firebaseUid = req.user.user_id;
  try {
    const user = await User.findOne({ firebaseUid });
    if (!user) {
      return res.json({ err: "User not found" });
    }
    res.json(user);
  } catch (error) {
    return res.status(500).json({ err: error.message });
  }
});

app.post("/analyze-job", async (req, res) => {
  console.log("inside analyze job");
  handler(req, res);
});

app.post("/generate", async (req, res) => {
  generateProposal(req, res);
});

app.get("/sample", (req, res) => {
  res.send("Sample working");
});

app.listen(3000, async () => {
  try {
    const db = await mongoose.connect(process.env.MONGODB_URI);
    console.log("Server running on port 3000 and connected to mongo");
  } catch (error) {
    console.log(error.message);
  }
});
