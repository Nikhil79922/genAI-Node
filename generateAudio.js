
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_DEEPSEEK_API_KEY,
  baseURL: "https://integrate.api.nvidia.com/v1",
});

async function textToSpeech() {
  const response = await openai.audio.speech.create({
    model: "openai/tts-1",
    voice: "alloy",
    input: "Hello Nikhil, your AI system is working perfectly."
  });

  const buffer = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync("speech.mp3", buffer);

  console.log("🔊 Audio saved!");
}

textToSpeech();