import { GoogleGenerativeAI } from "@google/generative-ai";

let genAI = null;

export async function askGemini(prompt, model = "gemini-pro") {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Gemini API key not configured. Please set GEMINI_API_KEY environment variable.");
  }

  if (!genAI) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }

  try {
    const modelInstance = genAI.getGenerativeModel({ model: model });
    const result = await modelInstance.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return {
      text: text,
      model: model,
      provider: "Google Gemini",
      usage: { prompt_tokens: null, completion_tokens: null, total_tokens: null }
    };
  } catch (error) {
    throw new Error(`Gemini API error: ${error.message}`);
  }
}
