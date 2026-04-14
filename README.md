# Aillucination

**The AI makes mistakes. Learn to see them.**

An interactive daily quiz that teaches you to detect and fix AI hallucinations. Spot the errors, fix the prompts, become a prompt master.

🌐 **[aillucination.com](https://aillucination.com)**

<!-- ![Aillucination Screenshot](docs/screenshot.png) -->

## How It Works

Each daily mission walks you through **3 phases** per question:

1. **🔍 Detect** — Read an AI response and identify what's wrong
2. **🔧 Fix** — Choose the prompt that avoids the hallucination
3. **📊 Analyze** — Understand why it works and get a takeaway tip

Complete your daily mission, build your streak, and share your mission report.

## 6 Categories of AI Errors

| Category | What It Means |
|---|---|
| 👻 **Factual Error** | The AI states something confidently wrong |
| 📚 **Source Fabrication** | The AI invents fake references or citations |
| 💻 **Code Hallucination** | The AI generates code with subtle bugs or fake APIs |
| 🔄 **Context Drift** | The AI loses track of the conversation context |
| 🧠 **Reasoning Error** | The AI makes flawed logical deductions |
| 🪞 **Manifest Incoherence** | The AI contradicts itself within the same response |

## Tech Stack

- **React 18** + **Vite 5** — fast builds, modern DX
- **Vanilla CSS** with CSS custom properties — lightweight, no framework overhead
- **Vercel** — deployment and analytics

No backend. No auth. Pure static app with `localStorage` persistence.

## Project Structure

```
src/
├── data/
│   ├── scenarios.json          # English scenarios (source of truth)
│   ├── scenarios-fr.json       # French (preserved for future i18n)
│   └── category-incidents.json # Category metadata
├── components/
│   ├── mascot/                 # Glitch ghost mascot
│   ├── quiz/                   # HowToPlay
│   ├── report/                 # MissionReport
│   └── ui/                     # ChatWindow, ChoiceCard, FixChoiceCard, etc.
├── screens/
│   ├── HomeScreen.jsx          # Daily mission launcher
│   ├── QuizScreen.jsx          # Full quiz flow (3 phases)
│   └── ResultsScreen.jsx       # Mission report + sharing
├── utils/
│   ├── dates.js                # Date helpers for daily rotation
│   ├── levels.js               # Level system + clearance labels
│   ├── mission.js              # Daily mission generation
│   ├── palette.js              # Color palette constants
│   ├── share.js                # Text report generation
│   ├── shareImage.js           # Image report generation
│   └── storage.js              # localStorage persistence
├── App.jsx
├── main.jsx
└── index.css
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app runs at [localhost:5173](http://localhost:5173).

## Contributing

We'd love your help — especially new scenarios! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

```bash
# Validate scenarios before committing
python scripts/validate-scenarios.py
```

## License

[MIT](LICENSE)
