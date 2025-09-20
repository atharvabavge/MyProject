import express from "express";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();
import { askOpenAI } from "./adapters/openai.js";
import { askGemini } from "./adapters/gemini.js";


import { askPerplexity } from "./adapters/perplexity.js";
import { askClaude } from "./adapters/claude.js";
import { askHuggingFace } from "./adapters/hf.js";
import { AI_MODELS } from "./models.js";
import rateLimit from "express-rate-limit";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(bodyParser.json());

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, '../public')));

// API rate limiting
app.use(rateLimit({ windowMs: 1000, max: 10 }));

app.post("/api/ask", async (req, res) => {
  const { provider, model, prompt } = req.body;
  try {
    let out;
    if (provider === "openai") out = await askOpenAI(prompt, model);
    else if (provider === "gemini") out = await askGemini(prompt, model);
    else if (provider === "claude") out = await askClaude(prompt, model);
    else if (provider === "perplexity") out = await askPerplexity(prompt, model);
    else if (provider === "huggingface") out = await askHuggingFace(prompt, model);
    else return res.status(400).json({ error: "Unknown provider" });

    // normalize response to { text, raw }
    const normalized = { text: out.text ?? out.result ?? JSON.stringify(out), raw: out };
    res.json({ ok: true, data: normalized });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get("/api/models", (req, res) => {
  res.json({ ok: true, models: AI_MODELS });
});

// Serve the main HTML file
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(3001, ()=> console.log("server listening on 3001"));
