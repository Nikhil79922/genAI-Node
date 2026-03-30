import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

async function generateImage() {
  const invokeUrl = "https://ai.api.nvidia.com/v1/genai/stabilityai/stable-diffusion-3-medium";

  const headers = {
    "Authorization": `Bearer ${process.env.NVIDIA_API_KEY}`,
    "Accept": "application/json",
  };

  const payload = {
    prompt: "Vintage steampunk airship flying over a Victorian city",
    cfg_scale: 5,
    aspect_ratio: "16:9",
    seed: 0,
    steps: 50,
    negative_prompt: ""
  };

  const response = await fetch(invokeUrl, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: { "Content-Type": "application/json", ...headers }
  });

  if (response.status !== 200) {
    const err = await response.text();
    throw new Error(err);
  }

  const data = await response.json();
//   console.log(data)

  const imageBase64 = data.image;

//   fs.writeFileSync('res.txt',JSON.stringify(data))

  fs.writeFileSync("output.png", Buffer.from(imageBase64, "base64"));

  console.log("✅ Image saved!");
}

generateImage();