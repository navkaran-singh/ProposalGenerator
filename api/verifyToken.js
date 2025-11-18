import admin from "firebase-admin";
import fs from "fs";

// Read JSON file relative to this module
const serviceAccount = JSON.parse(
  fs.readFileSync(new URL("./serviceAccountKey.json", import.meta.url))
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

async function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).send("Unauthorized: No token provided");
  }

  const token = authHeader.split(" ")[1];

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken; // uid, email, etc.
    next();
  } catch (error) {
    console.error("Token verification error:", error);

    if (error.message && error.message.includes("ENOTFOUND")) {
      return res
        .status(503)
        .send(
          "Service Unavailable: Cannot reach Firebase servers. Check internet/DNS."
        );
    }

    if (error.code === "auth/argument-error") {
      return res.status(400).send("Bad Request: Malformed or missing token.");
    }

    res.status(401).send("Unauthorized: Invalid token");
  }
}

export default verifyToken;
