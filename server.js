

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // stored in .env
});

// Route for consultation
app.post("/consult", async (req, res) => {
  try {
    const { notes } = req.body;

    const response = await openai.chat.completions.create({
      model: "openai/gpt-oss-20b:free", // ✅ use a valid OpenAI model
      messages: [
        {
          role: "user",
          content: `User Notes/Symptoms: ${notes}. Suggest doctors with id, agentprompt, description, specialist, reason, and image (JSON only).`,
        },
      ],
    });

    res.json({ reply: response.choices[0].message.content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
















