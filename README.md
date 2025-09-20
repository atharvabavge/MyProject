# AI Models Hub

A comprehensive website that brings together all major AI models from different providers in one unified interface. Experience ChatGPT, Gemini, Claude, and Perplexity models all in one place!

## 🚀 Features

- **Multi-Provider Support**: Access AI models from OpenAI, Google, Anthropic, and Perplexity
- **Modern UI**: Beautiful, responsive interface built with Bootstrap
- **Real-time Chat**: Interactive chat interface with all AI models
- **Model Organization**: Models organized by provider with descriptions
- **Trending Models**: Highlighted trending/popular AI models
- **Rate Limiting**: Built-in rate limiting to manage API usage
- **Error Handling**: Comprehensive error handling and user feedback

## 🤖 Supported AI Providers

### OpenAI (ChatGPT)
- GPT-4
- GPT-4 Turbo
- GPT-3.5 Turbo
- GPT-3.5 Turbo 16K

### Google Gemini
- Gemini Pro
- Gemini Pro Vision

### Anthropic Claude
- Claude 3 Opus
- Claude 3 Sonnet
- Claude 3 Haiku

### Perplexity AI
- Llama 3.1 Sonar Small (with web search)
- Llama 3.1 Sonar Large (with web search)
- Llama 3.1 Sonar Huge (with web search)



## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-models-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory with the following API keys:

   ```env
   # OpenAI API Key (for ChatGPT models)
   OPENAI_API_KEY=your_openai_api_key_here

   # Google Gemini API Key
   GEMINI_API_KEY=your_gemini_api_key_here

   # Anthropic Claude API Key
   CLAUDE_API_KEY=your_claude_api_key_here

   # Perplexity AI API Key
   PERPLEXITY_API_KEY=your_perplexity_api_key_here


   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open your browser**

   Navigate to `http://localhost:3001` to access the AI Models Hub

## 📝 API Endpoints

### GET /api/models
Returns the list of all available AI models organized by provider.

**Response:**
```json
{
  "ok": true,
  "models": {
    "openai": {
      "name": "OpenAI",
      "models": [...]
    },
    "gemini": {
      "name": "Google Gemini",
      "models": [...]
    },
    ...
  }
}
```

### POST /api/ask
Send a prompt to a specific AI model.

**Request:**
```json
{
  "provider": "openai",
  "model": "gpt-4",
  "prompt": "Hello, how are you?"
}
```

**Response:**
```json
{
  "ok": true,
  "data": {
    "text": "AI response here...",
    "raw": {...}
  }
}
```

## 🔧 Configuration

### Rate Limiting
The server includes built-in rate limiting (10 requests per second). You can modify this in `server/index.js`:

```javascript
app.use(rateLimit({ windowMs: 1000, max: 10 }));
```

### Adding New Providers
1. Create a new adapter in `server/adapters/`
2. Export a function that matches the pattern: `ask{ProviderName}(prompt, model)`
3. Add the provider to the main server logic
4. Update the models configuration in `server/models.js`

## 🎨 Customization

### Styling
The interface uses Bootstrap 5 and custom CSS. You can modify the styles in the `<style>` section of `index.html`.

### Adding New Models
Edit `server/models.js` to add new models to existing providers or add entirely new providers.

## 🚨 Important Notes

- **API Costs**: Each AI provider charges for API usage. Monitor your usage and costs.
- **API Keys**: Keep your API keys secure and never commit them to version control.
- **Rate Limits**: Each provider has their own rate limits in addition to the server's rate limiting.
- **Terms of Service**: Ensure you comply with each provider's terms of service.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- OpenAI for ChatGPT models
- Google for Gemini models
- Anthropic for Claude models
- Perplexity AI for their models
- Hugging Face for their model hub
- Bootstrap for the UI framework

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Check the documentation
- Review the API documentation for each provider

---

**Happy chatting with all your favorite AI models!** 🤖✨
