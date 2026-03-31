import axios from "axios";
import fs from "fs";
import FormData from "form-data";
import dotenv from "dotenv";
import multer from "multer";
import express from "express";
import path from "path";

dotenv.config();

const API_KEY = process.env.GLADIA_API_KEY;
const app = express();

if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = file.fieldname + "-" + Date.now() + ext;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
});

app.get("/", (req, res) => {
  res.send(`
    <h2>Upload Audio File</h2>
    <form action="/upload" method="post" enctype="multipart/form-data">
      <input type="file" name="audio" required />
      <button type="submit">Upload</button>
    </form>
  `);
});

app.post("/upload", upload.single("audio"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).send("No file uploaded");
    }

    const filePath = req.file.path;

    const formData = new FormData();
    formData.append("audio", fs.createReadStream(filePath));

    const response = await axios.post(
      "https://api.gladia.io/audio/text/audio-transcription/",
      formData,
      {
        headers: {
          ...formData.getHeaders(),
          "x-gladia-key": API_KEY,
        },
      }
    );

    const data = response.data.prediction_raw.transcription;

    const cleanText = data
      .map((item) => item.transcription.replace(",", "").trim())
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();

    console.log("Transcription:", cleanText);

    fs.unlinkSync(filePath);

    res.send(`
      <h2>Transcription Result</h2>
      <p>${cleanText}</p>
      <a href="/">Upload another file</a>
    `);
  } catch (err) {
    console.error("Error:", err.response?.data || err.message);

    // Cleanup file if exists
    if (req.file?.path && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).send("Error processing audio");
  }
});

// ✅ Start server
app.listen(3200, () => {
  console.log("🚀 Server running at http://localhost:3200");
});