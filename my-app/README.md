# Midnight Thought Logger 🌙

A reflection-based web application built with React + TypeScript for recording late-night thoughts with automatic timestamp capture, mood tagging, and pattern analysis.

## Project Structure

```
my-app/
├── public/
│   └── index.html
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Route pages
│   ├── services/       # API service layer
│   ├── hooks/          # Custom React hooks
│   ├── styles/         # Global styles and theme
│   ├── utils/          # Utility functions
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Entry point
│   └── routes.tsx      # Route configuration
└── package.json
```

## Features

- **Log Thoughts**: Record thoughts with automatic timestamp
- **Mood Tagging**: 6 mood options with emoji indicators
- **History**: View all logged thoughts
- **Dashboard**: Visual insights with charts (mood trends, peak hours, themes)
- **Reflection**: Summary statistics
- **Responsive UI**: Dark-themed interface

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start backend (Flask):
```bash
cd ../midnight-thought-logger
python app.py
```

3. Start frontend (in my-app folder):
```bash
npm run dev
```

4. Open browser to: `http://localhost:5173`

## Tech Stack

- React 18 + TypeScript
- Vite
- React Router
- Recharts (for data visualization)
- Flask backend (separate folder)

## Note

This tool is for self-reflection only and does not provide medical or psychological advice.
