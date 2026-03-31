import axios from "axios";
import fs from "fs";
import FormData from "form-data";
import dotenv from "dotenv";

dotenv.config();

const API_KEY = process.env.GLADIA_API_KEY;

async function speechToText() {
  try {
    const formData = new FormData();
    formData.append("audio", fs.createReadStream("./audio.mp3"));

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

    console.log("Transcription:");
    // console.log(response)
    const data = response.data.prediction_raw.transcription;

// Step 1: extract text
const text = data
  .map(item => item.transcription.trim())
  .join(" ");

// Step 2: clean spacing issues
const cleanText = text
  .replace(/\s+,/g, ",")   // fix space before comma
  .replace(/,+/g, ",")     // avoid double commas
  .replace(/\s+/g, " ")    // normalize spaces
  .trim();

console.log(cleanText);
  } catch (err) {
    console.error("Error:", err.response?.data || err.message);
  }
}

speechToText();