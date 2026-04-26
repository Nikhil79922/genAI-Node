import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const client = new Groq({
  apiKey: process.env.API_KEY,
});

const messages = [
  { role: "system", content: "Explain as if the users are techincal guy and familiar with coding." }
];

async function AIanswer(question) {
  try {
    messages.push({ role: "user", content: question });

    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages,
      temperature: 0.7,
      max_tokens: 50,
    });

    const reply = response.choices[0].message.content;

    messages.push({ role: "assistant", content: reply });

    console.log("\n AI:", reply);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

function startCLI() {
  process.stdout.write("Client's question: ");

  process.stdin.on("data", async (data) => {
    const input = data.toString().trim();


    if (input.toLowerCase() === "exit") {
      console.log(" Exiting...");
      process.exit(0);
    }

    if (!input) {
      process.stdout.write("Client's question: ");
      return;
    }

    console.log("⏳ Thinking...\n");

    await AIanswer(input);

    process.stdout.write("\n Client's question: ");
  });
  process.on("SIGINT", () => {
    console.log("\n Gracefully shutting down...");
    process.exit(0);
  });
}

startCLI();
