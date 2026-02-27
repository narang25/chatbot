import express from "express";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();

/* ===== MANUAL CORS (BULLETPROOF) ===== */
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");

  // Handle preflight
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

app.use(express.json());

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.post("/chat", async (req, res) => {
  console.log("🔥 POST /chat hit");

  try {
    const { messages } = req.body;

    const response = await client.chat.completions.create({
      model: "meta-llama/llama-4-scout-17b-16e-instruct",
      messages,
    });

    res.json({
      reply: response.choices[0].message.content,
    });
  } catch (err) {
    console.error("Groq error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(8080, () => {
  console.log("🚀 Server running on http://localhost:8080");
});
