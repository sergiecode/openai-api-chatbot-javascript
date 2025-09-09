# OpenAI API ChatBot - JavaScript

A minimal JavaScript console terminal chat application using the OpenAI API. This chatbot provides an interactive command-line interface to communicate with OpenAI's GPT models.

## 🚀 Features

- Interactive console-based chat interface
- Powered by OpenAI's GPT-3.5-turbo model
- Simple and clean code structure
- Environment variable configuration for API keys
- Error handling for API requests
- Easy to customize and extend

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (version 14 or higher)
- npm (Node Package Manager)
- An OpenAI API key

## 🛠️ Installation

1. Clone this repository or download the files:
```bash
git clone <repository-url>
cd openai-api-chatbot-javascript
```

2. Install the required dependencies:
```bash
npm install
```

3. Set up your environment variables:
   - Copy the `.env.template` file to `.env`:
   ```bash
   copy .env.template .env
   ```
   - Open the `.env` file and replace `your_openai_api_key_here` with your actual OpenAI API key

## 🔑 Getting an OpenAI API Key

1. Visit [OpenAI's website](https://openai.com)
2. Sign up or log in to your account
3. Navigate to the API section
4. Generate a new API key
5. Copy the key and paste it in your `.env` file

## 🚀 Usage

To start the chatbot, run:

```bash
npm start
```

or

```bash
npm run dev
```

Once started, you can:
- Type your messages and press Enter to send them to the AI
- Type `exit` to quit the application

### Example Conversation:
```
OpenAI ChatBot - Type "exit" to quit
You: Hello, how are you?
ChatGPT: Hello! I'm doing well, thank you for asking. How can I assist you today?
You: What's the weather like?
ChatGPT: I don't have access to real-time weather data, but I'd be happy to help you find weather information or discuss weather-related topics!
You: exit
```

## ⚙️ Configuration

You can customize the chatbot behavior by modifying the following parameters in `index.js`:

- **Model**: Change `"gpt-3.5-turbo"` to other available OpenAI models
- **Max Tokens**: Adjust the `max_tokens` value (default: 1000)
- **Temperature**: Modify the `temperature` value for response creativity (0-1, default: 0.7)

## 📁 Project Structure

```
openai-api-chatbot-javascript/
├── index.js              # Main application file
├── package.json          # Project dependencies and scripts
├── .env                  # Environment variables (create from template)
├── .env.template         # Template for environment variables
└── README.md            # Project documentation
```

## 🛡️ Security Notes

- Never commit your `.env` file to version control
- Keep your OpenAI API key secure and private
- The `.env` file is already included in `.gitignore` for your protection

## 🤝 Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Sergie Code**  
Software Engineer & Programming Instructor

Follow me on social media:

- 📸 **Instagram**: [@sergiecode](https://www.instagram.com/sergiecode)
- 🧑🏼‍💻 **LinkedIn**: [sergiecode](https://www.linkedin.com/in/sergiecode/)
- 📽️ **YouTube**: [@SergieCode](https://www.youtube.com/@SergieCode)
- 😺 **GitHub**: [sergiecode](https://github.com/sergiecode)
- 👤 **Facebook**: [sergiecodeok](https://www.facebook.com/sergiecodeok)
- 🎞️ **TikTok**: [@sergiecode](https://www.tiktok.com/@sergiecode)
- 🕊️ **Twitter**: [@sergiecode](https://twitter.com/sergiecode)
- 🧵 **Threads**: [@sergiecode](https://www.threads.net/@sergiecode)

## 🔧 Troubleshooting

### Common Issues:

1. **"Invalid API Key" Error**:
   - Make sure your API key is correctly set in the `.env` file
   - Verify that your OpenAI account has API access

2. **"Module not found" Error**:
   - Run `npm install` to install all dependencies

3. **Network/Connection Errors**:
   - Check your internet connection
   - Verify that OpenAI's API is accessible from your network

## 📚 Learn More

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Node.js Documentation](https://nodejs.org/docs)
- Visit my YouTube channel for more programming tutorials!

---

⭐ If you found this project helpful, please give it a star on GitHub!
