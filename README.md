# AI Chatbot

A professional AI chat interface built with React and Node.js, connected to any model available through [OpenRouter](https://openrouter.ai). Features real-time conversation, markdown rendering with code block support, and a clean dark interface.

## Live Demo

[View Demo](https://ai-chatbot-danny.vercel.app) <!-- Update after deploy -->

## Screenshot

<!-- Add screenshot after running the project -->

## Features

- Connects to any LLM available on OpenRouter (Llama, Mistral, Gemma, and more)
- Markdown rendering — bold, inline code, and fenced code blocks with language labels
- Typing indicator during response generation
- Copy response button on hover
- Suggested prompts on empty state
- Character limit validation (4000 chars)
- Keyboard shortcut: Enter to send, Shift+Enter for new line
- Error handling for API and network failures
- Fully responsive layout

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | Frontend UI |
| Vite | Build tool and dev server |
| Tailwind CSS | Styling |
| Node.js + Express | Backend API server |
| OpenAI SDK | LLM integration via OpenRouter |

## Getting Started

### Prerequisites

- Node.js 18+
- A free API key from [openrouter.ai](https://openrouter.ai) — sign up with Google or GitHub, no credit card required

### 1. Clone and install

```bash
git clone https://github.com/your-username/ai-chatbot.git
cd ai-chatbot

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 2. Configure the server

```bash
cd server
cp .env.example .env
```

Edit `.env` with your key and preferred model:

```
OPENROUTER_API_KEY=sk-or-v1-...
MODEL=meta-llama/llama-3.1-8b-instruct:free
PORT=3001
CLIENT_URL=http://localhost:5173
```

### 3. Choose a model

Browse available models at [openrouter.ai/models](https://openrouter.ai/models) and filter by **Free** to see no-cost options. Some examples:

| Model | ID |
|---|---|
| Llama 3.1 8B | `meta-llama/llama-3.1-8b-instruct:free` |
| Mistral 7B | `mistralai/mistral-7b-instruct:free` |
| Gemma 3 4B | `google/gemma-3-4b-it:free` |

Set your chosen model in the `MODEL` field of `.env`.

### 4. Run both servers

Open two terminals:

```bash
# Terminal 1 — backend
cd server && npm run dev

# Terminal 2 — frontend
cd client && npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Deployment

### Backend — Railway

1. Push this repository to GitHub
2. Create a new project at [railway.app](https://railway.app)
3. Point it to the `server/` folder
4. Add environment variables from your `.env`
5. Deploy

### Frontend — Vercel

1. Import the repository at [vercel.com](https://vercel.com)
2. Set the root directory to `client/`
3. Add environment variable:
   ```
   VITE_API_URL=https://your-backend.railway.app
   ```
4. Deploy

## Project Structure

```
ai-chatbot/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatHeader.jsx
│   │   │   ├── MessageList.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   ├── TypingIndicator.jsx
│   │   │   └── ChatInput.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── tailwind.config.js
└── server/
    ├── index.js
    ├── .env.example
    └── package.json
```

## Author

**Danny Escalante** — Systems Engineering Student
[GitHub](https://github.com/your-username) · [LinkedIn](https://linkedin.com/in/your-profile)
