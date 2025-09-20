import OpenAI from "openai";

let openai = null;

export async function askOpenAI(prompt, model = "gpt-3.5-turbo") {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OpenAI API key not configured. Please set OPENAI_API_KEY environment variable.");
  }

  if (!openai) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  try {
    const response = await openai.chat.completions.create({
      model: model,
      messages: [{ role: "user", content: prompt }],
    });
    return {
      text: response.choices[0].message.content,
      model: model,
      provider: "OpenAI",
      usage: response.usage
    };
  } catch (error) {
    throw new Error(`OpenAI API error: ${error.message}`);
  }
}
