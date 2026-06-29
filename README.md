<<<<<<< HEAD
# soft AI — React Chatbot

A modern, responsive AI chatbot built with **React**, **Vite**, and **styled-components**, powered by the **Cohere** API. It supports light/dark themes, a typing animation, and multiple conversation modes (Jokes, Scientific Analysis, Information).

## Features

- Three conversation modes: Jokes, Scientific Analysis, Information Center
- Light and dark theme toggle
- Animated typing effect and loading indicator
- Responsive layout with a collapsible sidebar on mobile
- API key managed safely via environment variables

## Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [styled-components](https://styled-components.com/)
- [react-icons](https://react-icons.github.io/react-icons/)
- [axios](https://axios-http.com/)
- [Cohere API](https://docs.cohere.com/)

## Project Structure

```
src/
├── components/
│   ├── Chatbot.jsx          # Main chatbot component (logic + JSX)
│   └── Chatbot.styles.js    # styled-components for the UI
├── constants/
│   └── bot.js               # Bot name, responses, modules & prompt helpers
├── services/
│   └── cohereService.js     # Cohere API calls + error handling
├── styles/
│   └── theme.js             # Light & dark theme definitions
├── App.jsx
├── main.jsx
├── App.css
└── index.css
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- A Cohere API key — get one from the [Cohere dashboard](https://dashboard.cohere.com/api-keys)

### Installation

1. Clone the repository:

   ```bash
   git clone <your-repo-url>
   cd chatbot
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root (you can copy the example):

   ```bash
   cp .env.example .env
   ```

   Then add your Cohere API key:

   ```env
   VITE_COHERE_API_KEY=your_cohere_api_key_here
   VITE_COHERE_MODEL=command-r
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite development server    |
| `npm run build`   | Build the app for production         |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

## Environment Variables

| Variable              | Required | Default     | Description                  |
| --------------------- | -------- | ----------- | ---------------------------- |
| `VITE_COHERE_API_KEY` | Yes      | —           | Your Cohere API key          |
| `VITE_COHERE_MODEL`   | No       | `command-r` | The Cohere chat model to use |

> **Security note:** Because this is a client-side app, any key in `VITE_*` variables is bundled into the frontend and visible to users. For production, route Cohere requests through a backend/proxy so the key is never exposed. The `.env` file is git-ignored and should never be committed.

## License

This project is open source and available under the [MIT License](LICENSE).
=======
# ChatBot
>>>>>>> bb54d12bae0ca0355c831b4541bc6aacef1efe9b
