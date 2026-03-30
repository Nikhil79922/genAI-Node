import Groq from "groq-sdk";
import dotenv from "dotenv";
// import { encoding_for_model } from "tiktoken";

dotenv.config();

// 🔑 Init Groq
const client = new Groq({
  apiKey: process.env.API_KEY,
});

// 🧠 Tokenizer (approx for most models)
// const enc = encoding_for_model("gpt-4o");

// 🔢 Function to count tokens
// const countTokens = (text) => {
//   const tokens = enc.encode(text);
//   return tokens.length;
// };

// 🚀 Main function
const generateResponse = async () => {
  const messages = [
    {
      role: "system",
      content: "You are a senior JavaScript developer. Be concise.",
    },
    {
      role: "user",
      content: "Explain closures in JavaScript with example",
    },
  ];

  // 🔢 Count input tokens
  // const inputText = messages.map(m => m.content).join(" ");
  // const inputTokens = countTokens(inputText);

  // console.log("🟡 Input Tokens:", inputTokens);

  // 🤖 API call
  const response = await client.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages,
    max_tokens: 10,
    // temperature: 1
    store: true, 
  });
console.log(response)
  const output = response.choices[0].message.content;

  // const outputTokens = countTokens(output);

  // console.log("🟢 Output Tokens:", outputTokens);
  // console.log("🔵 Total Tokens:", inputTokens + outputTokens);

  console.log("\n💬 AI Response:\n", output);
};

// run
generateResponse();