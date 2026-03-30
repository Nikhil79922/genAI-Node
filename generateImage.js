import Replicate from "replicate";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

async function generateImage() {
  try {
    const output = await replicate.run(
      "stability-ai/sdxl-lightning-4step", // ✅ WORKING MODEL
      {
        input: {
          prompt: "A futuristic cyberpunk city, neon lights, ultra realistic"
        }
      }
    );

    const imageUrl = output[0];

    const response = await fetch(imageUrl);
    const buffer = await response.arrayBuffer();

    fs.writeFileSync("output.png", Buffer.from(buffer));

    console.log("✅ Image saved!");
  } catch (err) {
    console.error("ERROR:", err.response?.data || err.message);
  }
}

generateImage();