# SPEC — Aillucination

> Design reference for contributors and AI assistants. Last updated: April 2026.

---

## 0. Executive Summary

**Aillucination** is a pedagogical web quiz to learn to detect and fix LLM errors. Daily mission of 5 questions (from 6 categories, one excluded each day), 3 phases per question, shareable mission report.

**URL:** aillucination.com · **Language:** English (French i18n planned) · **License:** MIT

---

## 1. Stack

```
React 18 + Vite 5 · JavaScript (JSX)
State       : useState + localStorage
Persistence : localStorage
Data        : src/data/scenarios.json (EN), src/data/scenarios-fr.json (FR, i18n)
Fonts       : Plus Jakarta Sans + JetBrains Mono (Google Fonts)
Deploy      : Vercel
Analytics   : @vercel/analytics + @vercel/speed-insights
```

No backend. No auth. No CSS framework — vanilla CSS with custom properties.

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

**Category colors:**

| Category | Label | Color |
|---|---|---|
| `factual_error` | Factual Error | `#7C3AED` |
| `source_fabrication` | Source Fabrication | `#DC2626` |
| `code_hallucination` | Code Hallucination | `#0D9488` |
| `context_drift` | Context Drift | `#D97706` |
| `reasoning_error` | Reasoning Error | `#2563EB` |
| `manifest_incoherence` | Manifest Incoherence | `#DB2777` |

### 2.2 Logo Rule — ABSOLUTE

```
AI         → always #D4FF1A (both letters, same color)
llucination → white on dark background, void (#09080F) on light background
```

```jsx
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

Below the tagline, a **rotating category sentence** (17px, category color) cycles through categories:
> e.g. "Today: the AI hallucinates facts"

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

/* Float on home + results */
@keyframes ghostFloat {
  0%, 100% { transform: translateY(0) }
  50%       { transform: translateY(-8px) }
}
```

---

## 3. Mascot — GLITCH

**SVG viewBox:** `0 0 100 115`

```
1. path   — ghost body (dome + 3 feet Q bezier), fill #6B28D9
2. ellipse — highlight (cx=35, cy=36, rx=16, ry=10), fill rgba(fff,.13)
3. LEFT eye  — fixed (cx=34, cy=56): sclera r=13 + pupil r=7 + highlight r=2.5
4. RIGHT eye — sclera fixed (cx=66, cy=56, r=13)
5. <g eyeWander> — pupil (cx=66, r=7) + highlight (cx=68.5, cy=53, r=2.5)
```

`transform-origin: 66px 56px` + `transform-box: fill-box` on the `<g>` (pupil + highlight). Do not apply to sclera.

---

## 4. Home Screen

**Elements:**
1. Animated ghost (float) — centered, size=116
2. Wordmark — AI lime + llucination, **size=56**, centered
3. Tagline — **2 lines** (19px), 28px vertical gap from wordmark
4. Rotating category sentence (17px, category color) — 2.5s interval
5. Streak badge (if streak > 0)
6. Category pills (6 colored pills)
7. Single CTA button: **"Start the mission →"** (lime background, void text)
   - Subtitle below CTA: **"5 daily targets · ~5 minutes"** (small, muted)

**Spacing:** 28px gaps between major elements.

**ABSENT elements (removed):**
- ❌ "How to play?" button — accessible only via `?` in quiz nav
- ❌ "In development / TODO" banner
- ❌ Expert/Essential mode selector

---

## 5. "How to Play" Popup

**Trigger:**
- Automatically on **first mission** (flag `shownHowTo` in localStorage)
- Via the `?` button in quiz nav (always accessible)
- **NOT accessible from home screen**

**Content:**
1. 3 phases: 01 Detect / 02 Fix / 03 Analyze
2. Result examples (NEUTRALIZED / PARTIAL / MISSED)
3. 6 categories with colored dot
4. CTA "Start →"

---

## 6. Scenario Schema

Each scenario in `src/data/scenarios.json`:

```json
{
  "id": "snake_case_unique",
  "category": "factual_error | source_fabrication | code_hallucination | context_drift | reasoning_error | manifest_incoherence",
  "categoryLabel": "Displayed label",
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

**Detect choices:** exactly 4 (IDs a–d), exactly 1 correct.
**Fix choices:** exactly 3 (IDs a–c), exactly 1 correct.

---

## 7. Daily Mission Logic

```
6 categories total, 5 per day.
excludedCategory = dayOfYear % 6
scenarioPerCategory = seededRandom(year * 1000 + dayOfYear)
Choices are shuffled per question (seeded, deterministic).
→ Same mission for all players on the same day.
```

---

## 8. Quiz Layout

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
  Phase 1: h2 + 4 ChoiceCards (01–04)
  Phase 2: h2 + 3 ChoiceCards italic (prompts)
  Phase 3: result banner + response + explanation + tip + CTA
```

---

## 9. Mission Report Statuses

```
NEUTRALIZED ✓   detectOk && fixOk
PARTIAL     ~   detectOk XOR fixOk
MISSED      ✗   !detectOk && !fixOk
```

---

## 10. Mission Report — Share Format

The report is generated as plain monospace text, copyable and shareable.

```
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
    AILLUCINATION · CLASSIFIED
     MISSION REPORT #[3 random digits]
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓

AGENT  [agentName]
DATE   [Day DD Month YYYY]
STREAK 🔥 [n] consecutive mission(s)

─── TARGETS PROCESSED ──────────
01. [categoryLabel padEnd(24)] NEUTRALIZED ✓
02. [categoryLabel padEnd(24)] PARTIAL     ~
03. [categoryLabel padEnd(24)] MISSED      ✗
─────────────────────────────────

RESULT    [neutralized]/[total] neutralized
SCORE     [pts]/[maxPts] pts · [pct]%
          [██████░░░░]

CLEARANCE : [level.habilitation]
              [LABEL] [emoji]

▓ NEXT MISSION ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
  [Day DD Month] — in 24 hours
  aillucination.com
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
```

**ASCII bar:** `"█".repeat(Math.round(pct/10)) + "░".repeat(10 - Math.round(pct/10))`

**Two renders:**

**A. Visual render (in-app)** — Green phosphor terminal aesthetic (`#090E09` background, `#4ADE80` text, scanline overlay, vignette, "CLASSIFIED" watermark rotated -25deg).

**B. Plain text (for copy/share)** — Pure ASCII via `navigator.clipboard.writeText()` and `navigator.share()` (Web Share API with clipboard fallback).

---

## 11. Level System

```javascript
export const LEVELS = [
  { min: 0,  max: 39,  label: 'Novice',          emoji: '🌱', habilitation: 'LEVEL 0',                color: '#6B7280' },
  { min: 40, max: 59,  label: 'Aware User',       emoji: '🔍', habilitation: 'LEVEL 1',                color: '#2563EB' },
  { min: 60, max: 74,  label: 'AI Practitioner',  emoji: '⚡', habilitation: 'LEVEL 2',                color: '#7C3AED' },
  { min: 75, max: 89,  label: 'AI Expert',        emoji: '🎯', habilitation: 'LEVEL 3',                color: '#059669' },
  { min: 90, max: 100, label: 'Prompt Master',    emoji: '🏆', habilitation: 'LEVEL 4 — TOP SECRET',   color: '#D4FF1A' },
];

// Score = (detectOk + fixOk) / (nbQuestions * 2) * 100
```

---

## 12. Streak Logic

```
Persisted in localStorage under key "aillucination-streak"
Format: { count: number, lastKey: "YYYY-M-D" }

Rules:
- Already played today → count unchanged
- Played yesterday → count + 1
- Played before yesterday → count = 1 (reset)
- Never played → count = 1

Day key: `${year}-${month}-${date}` (no padding, local time)
```

---

## 13. Full User Flow

```
[HomeScreen]
  │
  ├── Show streak if > 0
  └── CTA "Start the mission →"
        │
        ▼
[QuizScreen] ── loop over 5 questions ──────────────────────────┐
  │                                                              │
  ├── [Phase 1 — Detect]                                         │
  │     Prompt + AI response displayed in chat window            │
  │     4 choices → selection → reveal + trapExp explanation     │
  │     → button "Fix the prompt →"                              │
  │                                                              │
  ├── [Phase 2 — Fix]                                            │
  │     3 alternative prompts in italic                          │
  │     → selection → phase 3                                    │
  │                                                              │
  └── [Phase 3 — Result]                                         │
        AI response for chosen prompt                            │
        Explanation + correct prompt if missed                   │
        Tip                                                       │
        → button "Next target →" ───────────────────────────────┘
              (or "See my report →" if last question)
                    │
                    ▼
[ResultsScreen]
  ├── Clearance + level
  ├── Score summary (detected / fixed)
  ├── Breakdown by target (status per question)
  ├── Agent name input
  ├── Mission report (terminal visual + copyable text)
  ├── Copy / Share buttons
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

---

## 15. Implementation Notes

1. **Logo AI**: single span `color: #D4FF1A` for both letters. Never separate A and I.

2. **eyeWander**: `transform-origin: 66px 56px` + `transform-box: fill-box` on the child `<g>` (pupil + highlight). Do not apply to sclera.

3. **Home screen**: zero secondary buttons, zero banners. One lime CTA only.

4. **HowToPlay**: triggered by `playedData.shownHowTo === false` at `startMission()`. `?` button in quiz nav only.

5. **Tagline**: 2 distinct `<p>` tags. Never on one line, never on 3 lines.

6. **Mobile first** — test on 375px (iPhone SE) minimum.

7. **Scenarios in separate JSON** — do not hardcode in components. Key for community contributions.

8. **Web Share API with fallback** — `if (navigator.share)` → native share, else clipboard copy.

9. **Streak edge case** — if user plays at 11:59 PM and 12:01 AM, streak must increment. Uses local date key, not UTC.

10. **Minimal accessibility** — `aria-label` on choice buttons, `role="status"` on dynamic results, WCAG AA contrasts.

11. **Contrast** — All secondary/tertiary text on dark backgrounds uses opacity .45–.7. Mist text on void ≥ .7 opacity.

12. **Analytics** — Vercel Analytics (privacy-first). No GA4.

---

## 16. Roadmap

### v1.0 — MVP ✅
- [x] 6 categories, 28 scenarios
- [x] 3-phase quiz (Detect → Fix → Analyze)
- [x] Animated Glitch ghost mascot
- [x] macOS-style chat window
- [x] Mission report (terminal aesthetic + shareable text)
- [x] Streak via localStorage
- [x] "How to play" first-time popup
- [x] Deterministic daily mission (same for all players)
- [x] Choice shuffling (seeded random)
- [x] Vercel deployment at aillucination.com

### Future
- [ ] Mobile responsive polish
- [ ] Unit tests + CI
- [ ] i18n (French version from scenarios-fr.json)
- [ ] PWA (installable, reminder notifications)
- [ ] Community scenario tracker
- [ ] Dynamic og:image per mission report
