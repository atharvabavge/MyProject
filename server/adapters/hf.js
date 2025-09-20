import { HfInference } from "@huggingface/inference";

let hf = null;

export async function askHuggingFace(prompt, model = "microsoft/DialoGPT-medium") {
  if (!process.env.HUGGINGFACE_API_KEY) {
    throw new Error("Hugging Face API key not configured. Please set HUGGINGFACE_API_KEY environment variable.");
  }

  if (!hf) {
    hf = new HfInference(process.env.HUGGINGFACE_API_KEY);
  }

  try {
    const response = await hf.textGeneration({
      model: model,
      inputs: prompt,
      parameters: {
        max_new_tokens: 250,
        temperature: 0.7,
        do_sample: true,
      }
    });

    return {
      text: response.generated_text,
      model: model,
      provider: "Hugging Face",
      usage: { prompt_tokens: null, completion_tokens: null, total_tokens: null }
    };
  } catch (error) {
    throw new Error(`Hugging Face API error: ${error.message}`);
  }
}
