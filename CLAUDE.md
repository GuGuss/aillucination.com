# Aillucination — Claude Code Context

Interactive web quiz that teaches users to detect and fix AI assistant hallucinations. 6 questions per day (one per category), daily streak, 3 pedagogical phases per question. Content in English (French preserved in `scenarios-fr.json` for future i18n).

## Reference Docs

- Design system, colors, typography, editorial tone → `docs/brand-guide.md`
- Functional specs, user flows, quiz mechanics → `docs/spec.md`
- Scenario quality criteria → `CONTRIBUTING.md`
- Data source of truth → `src/data/scenarios.json` (English), `src/data/scenarios-fr.json` (French, preserved for i18n)

**Always read these files before touching the code.**

## Stack

| Tool | Usage |
|---|---|
| React 18 + Vite 5 | UI + build |
| Tailwind CSS 3 | Styling (utility-first, no custom CSS except global variables) |
| Zustand 4 | Global state (progress, streak) |
| Framer Motion 11 | Animations (quiz transitions, correct/incorrect feedback) |
| React Router 6 | Screen navigation |

No backend. No auth. Persistence via `localStorage` only.

## Structure

```
src/
├── data/
│   ├── scenarios.json        # English — do not edit manually, see CONTRIBUTING.md
│   └── scenarios-fr.json     # French — preserved for future i18n
├── components/
│   ├── quiz/                 # PhaseDetect, PhaseLearn, PhaseFix, QuizResult
│   ├── home/                 # DailyGrid, CategoryCard
│   ├── streak/               # StreakBadge, StreakModal
│   └── ui/                   # Button, Badge, ProgressBar, AnimatedCheck
├── hooks/
│   ├── useStreak.js          # read/write streak in localStorage
│   ├── useProgress.js        # daily progress (which categories completed)
│   └── useScenario.js        # scenario selection by category + date-based rotation
├── store/
│   └── quizStore.js          # Zustand: current quiz state
├── pages/
│   ├── Home.jsx              # daily grid
│   ├── Quiz.jsx              # full flow (3 phases)
│   ├── Stats.jsx             # personal history
│   └── About.jsx
├── utils/
│   ├── dateUtils.js          # scenario rotation: index = dayOfYear % total
│   └── scoreUtils.js         # score calculation, unlocked badges
├── App.jsx
├── main.jsx
└── index.css
```

## Data Format

Each scenario in `scenarios.json` follows this strict schema:

```json
{
  "id": "snake_case_unique",
  "category": "factual_error | source_fabrication | code_hallucination | context_drift | reasoning_error | manifest_incoherence",
  "categoryLabel": "Displayed label in English",
  "color": "#hex",
  "icon": "emoji",
  "prompt": "The prompt that misleads the AI",
  "aiResponse": "The problematic AI response",
  "detectQ": "What's wrong with this response?",
  "detectChoices": [
    { "id": "a", "text": "...", "correct": false },
    { "id": "b", "text": "...", "correct": true },
    { "id": "c", "text": "...", "correct": false },
    { "id": "d", "text": "...", "correct": false }
  ],
  "trapExp": "Explanation of the trap in 2-3 sentences.",
  "fixQ": "Which prompt avoids this error?",
  "fixChoices": [
    { "id": "a", "text": "Insufficient prompt", "correct": false, "aiResponse": "Still problematic response", "why": "Why this isn't enough." },
    { "id": "b", "text": "The correct prompt", "correct": true, "aiResponse": "Good response obtained", "why": "Why this prompt works." },
    { "id": "c", "text": "Another insufficient prompt", "correct": false, "aiResponse": "Still problematic response", "why": "Why this isn't enough." }
  ],
  "tip": "💡 The takeaway tip."
}
```

Category colors (always use these values):

| Category | Label | Color |
|---|---|---|
| `factual_error` | Factual Error | `#7C3AED` |
| `source_fabrication` | Source Fabrication | `#DC2626` |
| `code_hallucination` | Code Hallucination | `#0D9488` |
| `context_drift` | Context Drift | `#D97706` |
| `reasoning_error` | Reasoning Error | `#2563EB` |
| `manifest_incoherence` | Manifest Incoherence | `#DB2777` |

## Commands

```bash
npm install          # install dependencies
npm run dev          # dev server (localhost:5173)
npm run build        # production build
npm run preview      # preview the build
python scripts/validate-scenarios.py   # validate scenarios.json before commit
```

## Conventions

- **Language**: code, comments, and content all in English
- **Commits**: `type: description` — e.g. `feat: add streak freeze mechanic`, `scenario: add 5 code hallucination scenarios`
- **Branches**: `feat/name`, `fix/name`, `scenario/name`
- **Components**: PascalCase, one file per component
- **Hooks**: camelCase prefixed with `use`
- **Styling**: Tailwind only — no separate CSS files except `index.css` for global variables
- **State**: Zustand for global state, `useState` for component-local state
- **No network calls**: everything is static (scenarios.json imported, localStorage for persistence)
- **Validate** JSON before any commit touching `scenarios.json` with the Python script
