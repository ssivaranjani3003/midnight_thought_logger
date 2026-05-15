# 🌙 Midnight Thought Logger

> A mental health journaling companion for late-night reflection — with voice input, real-time AI support, crisis detection, and personalized coping tools.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-4.4-646CFF?style=flat&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)

---

## 🎯 What Is This?

Mental health struggles often peak at night when professional help isn't available. **Midnight Thought Logger** is a privacy-first journaling app that provides real-time emotional support, detects distress signals, and learns what coping techniques work best for you.

---

## ✨ Key Features

### 🎤 Voice-to-Text Journaling
Speak your thoughts instead of typing. Auto-detects your mood from what you say using the Web Speech API — no external service needed.

### 🚨 Crisis Detection & Intervention
Real-time text analysis monitors for distress signals with a 3-tier severity system. Immediately surfaces crisis hotlines (988, Crisis Text Line) and grounding exercises when needed.

### 📊 Pattern Recognition & Insights
After a few entries, the app identifies your dominant moods, emotional triggers (work, family, sleep), peak journaling times, and generates personalized AI insights.

### 🧰 Personalized Coping Toolkit
8 evidence-based techniques (CBT, grounding, breathing). Rate what helps — the toolkit learns your preferences and recommends the most effective techniques for your current mood.

### 💙 Context-Aware AI Companion
Responds to your mood + content + context. Detects triggers and provides specific, actionable advice. Works fully offline with an intelligent fallback system.

### 📅 More Features
- **Dashboard** — Weekly mood charts, energy correlation, mood transitions, streak tracking
- **Calendar** — GitHub-style activity heatmap
- **Goals** — Personal goal tracker with progress bar
- **Search** — Find thoughts by content, mood, or tags
- **Quotes** — Mood-based inspirational quotes
- **Export/Import** — Full data backup as JSON

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript |
| Build | Vite |
| Routing | React Router v6 |
| AI | Google Gemini (optional) + custom fallback |
| Voice | Web Speech API |
| Storage | localStorage (privacy-first) |
| Styling | CSS3 + CSS Variables |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+
- Chrome or Edge (for voice input)

### Run Locally

```bash
# Clone the repo
git clone https://github.com/ssivaranjani3003/midnight_thought_logger.git

# Navigate to frontend
cd midnight_thought_logger/frontend/my-app

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open `http://localhost:5173` in Chrome or Edge.

### Optional: Add Gemini AI Key
Get a free key at [aistudio.google.com](https://aistudio.google.com/app/apikey) and add it to `src/services/aiService.ts`. The app works fully without it using the built-in fallback system.

---

## 📁 Project Structure

```
frontend/my-app/src/
├── components/
│   ├── Navbar.tsx          # Responsive nav with hamburger menu
│   ├── MoodSelector.tsx    # 6-mood selector
│   ├── ThoughtCard.tsx     # Thought display card
│   └── Loader.tsx
├── pages/
│   ├── LogThought.tsx      # Main page — voice, crisis, AI, toolkit
│   ├── Companion.tsx       # AI chat interface
│   ├── Dashboard.tsx       # Analytics & charts
│   ├── Insights.tsx        # Pattern analysis
│   ├── Toolkit.tsx         # Coping techniques with ratings
│   ├── History.tsx         # All thoughts with delete
│   ├── Calendar.tsx        # Activity heatmap
│   ├── Goals.tsx           # Goal tracker
│   ├── Search.tsx          # Search by content/mood/tags
│   ├── Quotes.tsx          # Mood-based quotes
│   ├── Settings.tsx        # Export / Import / Clear
│   └── About.tsx
├── services/
│   ├── aiService.ts        # AI responses + crisis integration
│   ├── voiceService.ts     # Voice-to-text + emotion detection
│   ├── crisisDetection.ts  # 3-tier crisis detection
│   ├── patternAnalysis.ts  # Trend analysis + insights
│   ├── copingToolkit.ts    # Learning recommendation system
│   ├── companion.ts        # Context-aware companion logic
│   └── api.ts              # localStorage CRUD + analytics
├── hooks/
│   └── useThoughts.ts
└── styles/
    └── global.css
```

---

## 🔒 Privacy

- **100% local** — all data stays in your browser's localStorage
- **No account required** — open and use immediately
- **No tracking** — zero analytics or telemetry
- **Full control** — export, import, or delete your data anytime

---

## ⚠️ Disclaimer

This app is a self-reflection tool and does **not** replace professional mental health care.

If you are in crisis:
- 📞 **Call 988** (Suicide & Crisis Lifeline — US)
- 💬 **Text HOME to 741741** (Crisis Text Line)
- 🌍 **International:** [findahelpline.com](https://findahelpline.com)

---

## 📄 License

MIT — free to use, fork, and build on.

---

**Built with 💙 for anyone who's ever felt alone at 3 AM**
