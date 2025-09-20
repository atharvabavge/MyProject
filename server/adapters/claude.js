import Anthropic from "@anthropic-ai/sdk";

let anthropic = null;

export async function askClaude(prompt, model = "claude-3-sonnet-20240229") {
  if (!process.env.CLAUDE_API_KEY) {
    throw new Error("Claude API key not configured. Please set CLAUDE_API_KEY environment variable.");
  }

  if (!anthropic) {
    anthropic = new Anthropic({
      apiKey: process.env.CLAUDE_API_KEY,
    });
  }

  try {
    const response = await anthropic.messages.create({
      model: model,
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    });

    return {
      text: response.content[0].text,
      model: model,
      provider: "Anthropic Claude",
      usage: response.usage
    };
  } catch (error) {
    throw new Error(`Claude API error: ${error.message}`);
  }
}
