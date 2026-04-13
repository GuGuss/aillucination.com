# SPEC v2.1 — Aillucination
> Complete reference. Last updated: April 2026.
> Use as startup context for Claude Code.

---

## 0. Executive Summary

**Aillucination** is a pedagogical web quiz to learn to detect and fix LLM errors. Daily mission of 5 questions (1/category), 2 phases per question, shareable mission report.

**URL:** aillucination.com · **Language:** English (French i18n planned) · **Model:** free, open source MIT

---

## 1. Stack

```
React 18 + Vite · TypeScript · Tailwind CSS v3
State       : Zustand + useState
Persistence : localStorage
Data        : src/data/scenarios.json (EN), src/data/scenarios-fr.json (FR, i18n)
Fonts       : Plus Jakarta Sans + JetBrains Mono (Google Fonts)
Deploy      : Vercel
```

---

## 2. Visual Identity

### 2.1 Palette

```
--void:    #09080F   Main background
--deep:    #120F23   Secondary background
--signal:  #6B28D9   Brand, buttons
--lime:    #D4FF1A   Primary accent + AI in logo
--mist:    #C4B5FD   Secondary text on dark background
--ghost:   #F2EEFF   Light screen background
--correct: #10B981   Correct state
--wrong:   #EF4444   Incorrect state
```

**Categories:** contradiction `#DC2626` · hallucination `#7C3AED` · sycophancy `#059669` · precision `#D97706` · constraint `#2563EB`

### 2.2 Logo Rule — ABSOLUTE

```
AI         → always #D4FF1A (both letters, same color)
llucination → white on dark background, void (#09080F) on light background
```

```tsx
function Wordmark({ size = 18, onDark = true }) {
  return (
    <span style={{ fontWeight: 800, fontSize: size, letterSpacing: "-.7px" }}>
      <span style={{ color: "#D4FF1A" }}>AI</span>
      <span style={{ color: onDark ? "#FFFFFF" : "#09080F" }}>llucination</span>
    </span>
  );
}
```

❌ Never put A and I in different colors.
❌ Never use any color other than #D4FF1A for AI.

### 2.3 Official Tagline

```
Spot mistakes. Fix them.      ← white, fontWeight 600, 19px
Become a prompt master.       ← lime #D4FF1A, fontWeight 700, 19px
```

Fixed structure: 2 lines, 1 neutral action + 1 lime benefit. Never on a single line.

Below the tagline, a **rotating category sentence** (17px, white, opacity .7) cycles through categories:
> e.g. "Today: detect a Factual Hallucination 👻"

### 2.4 Favicon

The favicon is the **Glitch ghost mascot SVG** with a transparent background and animated wandering eye (same asset as the in-app mascot). No solid background, no rounded square — just the ghost on transparency.

### 2.5 Typography

```
Interface  : Plus Jakarta Sans (400/500/600/700/800)
Terminal   : JetBrains Mono (400/700) — report + mono labels only
```

### 2.6 Animations

```css
/* Right eye GLITCH — 9s continuous */
@keyframes eyeWander {
  0%  { transform: translate(0,0) }
  12% { transform: translate(-5px,2px) }
  25% { transform: translate(-4px,-4px) }
  40% { transform: translate(3px,-3px) }
  54% { transform: translate(5px,1px) }
  68% { transform: translate(3px,4px) }
  82% { transform: translate(-2px,3px) }
  92% { transform: translate(-5px,-1px) }
  100%{ transform: translate(0,0) }
}
/* Apply to pupil+highlight group of right eye */
/* transform-origin: 66px 56px · transform-box: fill-box */

/* Float on home + results */
@keyframes ghostFloat {
  0%, 100% { transform: translateY(0) }
  50%       { transform: translateY(-8px) }
}
```

---

## 3. Mascot GLITCH

**SVG viewBox:** `0 0 100 115`

```
1. path  — ghost body (dome + 3 feet Q bezier), fill #6B28D9
2. ellipse — highlight (cx=35, cy=36, rx=16, ry=10), fill rgba(fff,.13)
3. LEFT eye — fixed (cx=34, cy=56): sclera r=13 + pupil r=7 + highlight r=2.5
4. RIGHT eye — sclera fixed (cx=66, cy=56, r=13)
5. <g eyeWander> — pupil (cx=66, r=7) + highlight (cx=68.5, cy=53, r=2.5)
```

---

## 4. Home Screen — HomeScreen

**Elements:**
1. Animated ghost (float) — centered, size=116
2. Wordmark — AI lime + llucination, **size=56**, centered
3. Tagline — **2 lines** (19px), 28px vertical gap from wordmark
4. Rotating category sentence (17px, white, opacity .7) — separate from tagline, 28px gap
5. Streak badge (if streak > 0)
6. Category pills (5 colored pills)
7. Single CTA button: **"Start the mission →"** (lime background, void text)
   - Subtitle below CTA: **"5 daily targets · ~5 minutes"** (small, muted)

**Spacing:** 28px gaps between major elements (ghost → wordmark → tagline → rotating sentence → CTA). Previous 20px gaps are now 28px.

**ABSENT elements (removed):**
- ❌ "How to play?" button — accessible only via `?` in quiz nav
- ❌ "In development / TODO" banner
- ❌ Expert/Essential mode selector

---

## 5. "How to Play" Popup — HowToPlay

**Trigger:**
- Automatically on **first mission** (flag `shownHowTo` in localStorage)
- Via the `?` button in quiz nav (always accessible)
- **NOT accessible from home screen**

**Content:**
1. 3 phases: 01 Detect / 02 Fix / 03 Analyze
2. Result examples (NEUTRALIZED / PARTIAL / MISSED)
3. 5 categories with colored dot
4. CTA "Start →"

---

## 6. Question Structure

```typescript
interface MissionQuestion {
  id: string;
  cat: "contradiction"|"hallucination"|"sycophancy"|"precision"|"constraint";
  catLabel: string;
  catDesc: string;    // subtitle displayed under category name
  color: string;
  num: string;        // "01" to "05"
  prompt: string;
  aiResp: string;
  dQ: string;         // phase 1 question
  dC: { id:"a"|"b"|"c"|"d"; t:string; ok:boolean }[];
  trap: string;       // explanation shown after phase 1 answer
  fQ: string;         // phase 2 question
  fC: {
    id:"a"|"b"|"c";
    t: string;        // alternative prompt (displayed italic + quotes)
    ok: boolean;
    r: string;        // simulated AI response
    w: string;        // why it works or not
  }[];
  tip: string;
}
```

---

## 7. Quiz Layout — Visual Structure

```
[Dark nav]
  Logo sm | Progress dots | pts badge | ?

[Progress bar — category color]

[Mission header — centered]
  · MISSION · TARGET 02/05 ·
  Category name (large, category color)
  Category description (small, mist)
  PhaseBar centered (Detect → Fix → Result)

[Chat window macOS]
  ● ● ●  CONVERSATION · AI
  [User bubble → right, signal background]
  [AI bubble ← left, signal/red/green background by state]

[Question + choices area]
  Phase 1: h2 + 4 ChoiceCards (01-04)
  Phase 2: h2 + 3 ChoiceCards italic (prompts)
  Phase 3: result banner + response + explanation + tip + CTA
```

---

## 8. Mission Report Statuses

```
NEUTRALIZED ✓   detectOk && fixOk
PARTIAL     ~   detectOk XOR fixOk
MISSED      ✗   !detectOk && !fixOk
```

⚠️ "ON THE RUN" is **removed**. Always use **MISSED**.

---

## 9. Mission Report — Share Format

The report is generated as plain monospace text, copyable and shareable.

```
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
    AILLUCINATION · CLASSIFIED
     MISSION REPORT #[3 random digits]
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓

AGENT  [agentName]
DATE   [Month DD, YYYY]
MODE   [Essential (5 targets) | Expert (10 targets)]
STREAK 🔥 [n] consecutive mission(s)

─── TARGETS PROCESSED ───────────
[icon] [categoryLabel padEnd(20)] NEUTRALIZED ✓  ← detectOk && fixOk
[icon] [categoryLabel padEnd(20)] PARTIAL     ~  ← detectOk XOR fixOk
[icon] [categoryLabel padEnd(20)] MISSED      ✗  ← !detectOk && !fixOk
─────────────────────────────────

RESULT    [neutralized]/[total] neutralized
SCORE     [pts]/[maxPts] pts · [pct]%
          [ASCII bar 10 chars: ██████░░░░]

CLEARANCE: [clearance level]
           [label] [emoji]

▓ NEXT MISSION ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
  [Month DD] — in 24 hours
  aillucination.com
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
```

**ASCII bar:** `"█".repeat(Math.round(pct/10)) + "░".repeat(10 - Math.round(pct/10))`

**Two renders:**

**A. Visual render (in-app)**
- Background `#090E09`
- Scanline CSS overlay (`repeating-linear-gradient`)
- Vignette overlay (`radial-gradient`)
- "CLASSIFIED" watermark rotated -25deg, very transparent
- Green phosphor text `#4ADE80` in monospace
- Centered header with `▓▓▓` lines
- Agent info (AGENT / DATE / MODE / STREAK)
- Targets list with color by status
- ASCII progress bar
- Clearance badge
- "Next mission" block with very transparent red background

**B. Plain text (for copy/share)**
- Same content in pure ASCII, no color
- Copyable via `navigator.clipboard.writeText()`
- Shareable via `navigator.share()` (Web Share API, mobile)
- Fallback: copy if Web Share API unavailable

---

## 10. Level System

```typescript
export const LEVELS: Level[] = [
  { min: 0,  max: 39,  label: "Neophyte",          emoji: "🌱", clearance: "LEVEL 0",                    color: "#6B7280" },
  { min: 40, max: 59,  label: "Aware User",        emoji: "🔍", clearance: "LEVEL 1",                    color: "#2563EB" },
  { min: 60, max: 74,  label: "AI Practitioner",   emoji: "⚡", clearance: "LEVEL 2",                    color: "#7C3AED" },
  { min: 75, max: 89,  label: "AI Expert",          emoji: "🎯", clearance: "LEVEL 3",                    color: "#059669" },
  { min: 90, max: 100, label: "Prompt Master",      emoji: "🏆", clearance: "LEVEL 4 — ULTRA CLASSIFIED", color: "#D97706" },
];

// Score = (detectOk + fixOk) / (nbQuestions * 2) * 100
export function getLevel(pct: number): Level {
  return LEVELS.find(l => pct >= l.min && pct <= l.max) ?? LEVELS[0];
}
```

---

## 11. Streak Logic

```typescript
// src/hooks/useStreak.ts
// Persisted in localStorage under key "aillucination-streak"

// Stored format:
// { count: number, lastKey: "YYYY-M-D" }

// Rules:
// - Already played today → count unchanged
// - Played yesterday → count + 1
// - Played before yesterday or earlier → count = 1 (reset)
// - Never played → count = 1

// Day key: `${year}-${month}-${date}` (no padding)
```

---

## 12. Scenarios — Current Categories (v1)

| ID | Label | Icon | Scenarios |
|----|-------|------|-----------|
| `contradiction` | Logical Contradiction | 🔄 | 2 |
| `hallucination` | Factual Hallucination | 👻 | 2 |
| `sycophancy` | Sycophancy Bias | 🪞 | 2 |
| `precision` | False Precision | 🎲 | 2 |
| `constraint` | Ignored Constraint | 🧩 | 2 |

### Mode Selection

```typescript
// Essential: 1 scenario out of 2 (even indices → 5 questions)
const essential = scenarios.filter((_, i) => i % 2 === 0);

// Expert: all scenarios (10 questions)
const expert = scenarios;
```

---

## 13. Full User Flow

```
[HomeScreen]
  │
  ├── Show streak if > 0
  ├── Mode selection (Essential / Expert)
  └── CTA "Accept the mission →"
        │
        ▼
[QuizScreen] ── loop over N questions ───────────────────────────┐
  │                                                               │
  ├── [Phase 1 — Detect]                                          │
  │     Prompt + AI response displayed                            │
  │     4 choices → selection → reveal + explanation              │
  │     → button "Fix the prompt →"                               │
  │                                                               │
  ├── [Phase 2 — Fix]                                             │
  │     3 alternative prompts in italic                           │
  │     → immediate selection → phase 3                           │
  │                                                               │
  └── [Phase 3 — Result]                                          │
        AI response for chosen prompt                             │
        Explanation + correct prompt if missed                    │
        Tip                                                        │
        → button "Next target →" ────────────────────────────────┘
              (or "View my report →" if last question)
                    │
                    ▼
[ResultsScreen]
  ├── Clearance + level
  ├── Score summary (global / detected / fixed)
  ├── Breakdown by category (bars)
  ├── Agent name input
  ├── Mission report (terminal visual + copyable text)
  ├── Copy / Share buttons (Web Share API)
  └── "New mission" → HomeScreen
```

---

## 14. SEO and Social Sharing

```html
<!-- Open Graph -->
<meta property="og:title" content="Aillucination — The AI makes mistakes. Learn to see them." />
<meta property="og:description" content="Interactive quiz to detect AI hallucinations. Get your agent clearance." />
<meta property="og:image" content="https://aillucination.com/og-image.png" />
<meta property="og:url" content="https://aillucination.com" />
<meta property="og:type" content="website" />

<!-- Twitter/X Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Aillucination" />
<meta name="twitter:description" content="Quiz to detect AI hallucinations. What's your level?" />
<meta name="twitter:image" content="https://aillucination.com/og-image.png" />
```

**og:image spec:** 1200×630px, background `#090E09`, Glitch centered left, title right, tagline, URL. Terminal style.

---

## 15. GitHub — Recommended Configuration

**Repo name:** `aillucination`
**Description:** Interactive quiz to detect and fix AI hallucinations · Learn prompt engineering
**Website:** https://aillucination.com
**Topics:** `ai` `hallucination` `llm` `quiz` `education` `prompt-engineering` `react` `open-source`

**Root files:**
- `README.md` — main showcase
- `SPEC.md` — this file
- `CONTRIBUTING.md` — contribution guide
- `CODE_OF_CONDUCT.md` — Contributor Covenant
- `CHANGELOG.md` — version history
- `LICENSE` — MIT

**Branch protection on `main`:**
- Require PR review before merge
- Require green CI (lint + tests)
- No force push

---

## 16. Environment Variables

```bash
# .env.local (not committed)
VITE_ANTHROPIC_API_KEY=sk-ant-...   # For prompt analyzer (v1.5)

# .env.example (committed — template for contributors)
VITE_ANTHROPIC_API_KEY=your_key_here
```

---

## 17. npm Commands

```bash
npm run dev          # Vite dev server
npm run build        # Production build
npm run preview      # Preview build
npm run lint         # ESLint
npm run format       # Prettier
npm run test         # Vitest
npm run test:ui      # Vitest UI
npm run typecheck    # tsc --noEmit
```

---

## 18. Vercel Deployment

```json
// vercel.json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" }
      ]
    }
  ]
}
```

---

## 19. Implementation Notes

1. **Logo AI**: single span `color: #D4FF1A` for both letters. Never separate A and I.

2. **eyeWander**: `transform-origin: 66px 56px` + `transform-box: fill-box` on the child `<g>` (pupil + highlight). Do not apply to sclera.

3. **Home screen**: zero secondary buttons, zero banners. One lime CTA only.

4. **HowToPlay**: triggered by `playedData.shownHowTo === false` at `startMission()`. `?` button in quiz nav only.

5. **MISSED**: grep `EN FUITE` or `MANQUÉE` in the entire codebase → replace with MISSED.

6. **Tagline**: 2 distinct `<p>` tags. Never on one line, never on 3 lines.

7. **Mobile first** — 80% of shares for this type of app happen on mobile. Test on 375px (iPhone SE) from the start.

8. **Scenarios in separate JSON** — do not hardcode in components. This is key for community contributions.

9. **Web Share API with fallback** — `if (navigator.share)` → native share, else clipboard copy. Test on iOS Safari.

10. **Streak edge case** — if user plays at 11:59 PM and 12:01 AM, streak must increment. Use local date key, not UTC.

11. **Minimal accessibility** — `aria-label` on choice buttons, `role="status"` on dynamic results, WCAG AA contrasts.

12. **Contrast** — All secondary/tertiary text on dark backgrounds uses opacity .45–.7 (not .25–.45). Mist text on void ≥ .7 opacity for readability.

12. **No invasive analytics** — the "no ads, no tracking" positioning is a marketing argument. If analytics: Plausible or Umami (privacy-first), not GA4.

---

## 20. Roadmap & TODO

### v1.0 — MVP ✅
- [x] 5 questions, 3 phases, animated ghost
- [x] macOS chat window
- [x] Mission report (MISSED, not ON THE RUN)
- [x] Streak localStorage
- [x] "How to play" first-time popup
- [x] 2-line tagline + rotating category sentence
- [x] AI always in lime (consistency)
- [x] Home: 1 CTA only, no TODO banner
- [ ] Mobile responsive
- [ ] Unit tests
- [ ] Vercel deployment + aillucination.com

### v1.1 — Open Source 💻
- [ ] src/data/scenarios.json (scenarios separated from code)
- [ ] GitHub Actions CI
- [ ] "New Scenario" issue template
- [ ] LICENSE MIT + CONTRIBUTING.md

### v1.2 — Daily Trap 📅
- [ ] Deterministic scenario per date
- [ ] Same mission for all players
- [ ] Lock after one game/day

### v1.3 — Full Streak 🔥
- [ ] Reminder notification (PWA)
- [ ] Calendar visualization

### v1.4 — Community Tracker 🏆
- [ ] Hallucination reporting form
- [ ] Public database + community voting

### Future
- [ ] i18n (French version from scenarios-fr.json)
- [ ] Model comparison by category
- [ ] Prompt analyzer (live API)
- [ ] Installable PWA
- [ ] Dynamic og:image
