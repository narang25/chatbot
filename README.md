# 🤖 Groq Chatbot

A full-stack AI chatbot powered by [Groq](https://groq.com/) and the **LLaMA 4 Scout** model. Features a React frontend with a clean chat UI and a Node.js/Express backend.

## Tech Stack

- **Backend:** Node.js, Express, Groq SDK
- **Frontend:** React 19, Vite
- **AI Model:** `meta-llama/llama-4-scout-17b-16e-instruct` (via Groq API)

## Project Structure

```
├── server.js            # Express API server (/chat endpoint)
├── chatbot.js           # CLI chatbot (terminal version)
├── package.json         # Backend dependencies
├── .env                 # API keys (not committed)
└── frontend/
    └── chatbot-ui/      # React + Vite frontend
        ├── src/
        │   ├── App.jsx  # Chat UI component
        │   ├── App.css  # Styles
        │   └── main.jsx # Entry point
        └── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- A [Groq API key](https://console.groq.com/)

### 1. Clone the repo

```bash
git clone https://github.com/narang25/chatbot.git
cd chatbot
```

### 2. Set up environment variables

Create a `.env` file in the root directory:

```
GROQ_API_KEY=your_groq_api_key_here
```

### 3. Install dependencies

```bash
# Backend
npm install

# Frontend
cd frontend/chatbot-ui
npm install
```

### 4. Run the app

Start both servers in separate terminals:

```bash
# Terminal 1 — Backend (runs on port 8080)
node server.js

# Terminal 2 — Frontend (runs on port 5173)
cd frontend/chatbot-ui
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser and start chatting!

### CLI Mode

You can also run the chatbot directly in your terminal:

```bash
node chatbot.js
```

Type `exit` to quit.

## License

ISC
