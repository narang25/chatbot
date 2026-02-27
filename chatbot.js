import Groq from "groq-sdk";
import readlineSync from "readline-sync";
import dotenv from "dotenv";

dotenv.config();

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const messages = [
  { role: "system", content: "You are a helpful chatbot." }
];

async function chat() {
  console.log("🤖 Free Chatbot started (Groq)\n");

  while (true) {
    const input = readlineSync.question("You: ");
    if (input.toLowerCase() === "exit") break;

    messages.push({ role: "user", content: input });

    try {
      const response = await client.chat.completions.create({
        model: "meta-llama/llama-4-scout-17b-16e-instruct",
        messages,
      });

      const reply = response.choices[0].message.content;
      messages.push({ role: "assistant", content: reply });

      console.log("Bot:", reply, "\n");
    } catch (err) {
      console.log("❌ Error:", err.error?.message || err.message);
    }
  }
}

chat();
