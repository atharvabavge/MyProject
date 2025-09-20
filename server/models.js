export const AI_MODELS = {
  openai: {
    name: "OpenAI",
    models: [
      { id: "gpt-4", name: "GPT-4", description: "Most capable model" },
      { id: "gpt-4-turbo", name: "GPT-4 Turbo", description: "Latest GPT-4 with improved performance" },
      { id: "gpt-3.5-turbo", name: "GPT-3.5 Turbo", description: "Fast and cost-effective" },
      { id: "gpt-3.5-turbo-16k", name: "GPT-3.5 Turbo 16K", description: "Extended context window" }
    ]
  },
  gemini: {
    name: "Google Gemini",
    models: [
      { id: "gemini-pro", name: "Gemini Pro", description: "Advanced reasoning and code generation" },
      { id: "gemini-pro-vision", name: "Gemini Pro Vision", description: "Multimodal capabilities" }
    ]
  },
  claude: {
    name: "Anthropic Claude",
    models: [
      { id: "claude-3-opus-20240229", name: "Claude 3 Opus", description: "Most powerful model" },
      { id: "claude-3-sonnet-20240229", name: "Claude 3 Sonnet", description: "Balanced performance" },
      { id: "claude-3-haiku-20240307", name: "Claude 3 Haiku", description: "Fast and cost-effective" }
    ]
  },
  perplexity: {
    name: "Perplexity AI",
    models: [
      { id: "llama-3.1-sonar-small-128k-online", name: "Llama 3.1 Sonar Small", description: "Real-time web search" },
      { id: "llama-3.1-sonar-large-128k-online", name: "Llama 3.1 Sonar Large", description: "Advanced reasoning with web search" },
      { id: "llama-3.1-sonar-huge-128k-online", name: "Llama 3.1 Sonar Huge", description: "Most capable with web search" }
    ]
  },

};

export const TRENDING_MODELS = [
  { provider: "openai", model: "gpt-4", trending: true },
  { provider: "gemini", model: "gemini-pro", trending: true },
  { provider: "claude", model: "claude-3-opus-20240229", trending: true },
  { provider: "perplexity", model: "llama-3.1-sonar-large-128k-online", trending: true }
];
