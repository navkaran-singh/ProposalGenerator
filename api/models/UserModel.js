import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  bio: {
    type: String,
    required: true,
  },
  skills: {
    type: [String],
    required: true,
  },
  projects: {
    type: [
      {
        title: String,
        description: String,
        outcome: String,
      },
    ],
    required: true,
  },
  unique: {
    type: String,
    required: true,
  },
  tone: {
    type: String,
    required: true,
  },
  firebaseUid: {
    type: String,
    required: true,
    unique: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("User", UserSchema);
