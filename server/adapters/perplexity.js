import OpenAI from "openai";

let perplexity = null;

export async function askPerplexity(prompt, model = "llama-3.1-sonar-small-128k-online") {
  if (!process.env.PERPLEXITY_API_KEY) {
    throw new Error("Perplexity API key not configured. Please set PERPLEXITY_API_KEY environment variable.");
  }

  if (!perplexity) {
    perplexity = new OpenAI({
      apiKey: process.env.PERPLEXITY_API_KEY,
      baseURL: "https://api.perplexity.ai",
    });
  }

  try {
    const response = await perplexity.chat.completions.create({
      model: model,
      messages: [{ role: "user", content: prompt }],
    });

    return {
      text: response.choices[0].message.content,
      model: model,
      provider: "Perplexity AI",
      usage: response.usage
    };
  } catch (error) {
    throw new Error(`Perplexity API error: ${error.message}`);
  }
}
