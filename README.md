<p align="center">
  <a href="https://aillucination.com">
    <img src="docs/images/glitch.svg" alt="Glitch — the Aillucination mascot" width="100" />
  </a>
</p>

<h1 align="center">Aillucination</h1>

<p align="center">
  <strong>The AI makes mistakes. Learn to see them.</strong><br>
  An interactive daily quiz that teaches you to detect and fix AI hallucinations.
</p>

<p align="center">
  <a href="https://aillucination.com"><strong>🌐 Play now → aillucination.com</strong></a>
</p>

<p align="center">
  <img src="docs/images/home.png" alt="Aillucination — Home screen" width="720" />
</p>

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

## Mission Report

After each mission, get a shareable report with your clearance level.

<p align="center">
  <img src="docs/images/report.png" alt="Aillucination — Mission report" width="720" />
</p>

## Tech Stack

- **React 18** + **Vite 5** — fast builds, modern DX
- **Vanilla CSS** with CSS custom properties — lightweight, no framework overhead
- **Vercel** — deployment and analytics

No backend. No auth. Pure static app with `localStorage` persistence.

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
