import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();
const ai = new GoogleGenAI({apiKey:process.env.GEMINI_KEY});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Share the 12 LPA interview questions in MERN stack",
    config:{
        systemInstruction:"Response Like a super technical guy in 300 words "
    }
    
  });
  console.log(response.text);
}

await main();