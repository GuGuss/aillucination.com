# Contributing to Aillucination

Thanks for wanting to contribute! This project thrives on its scenarios — every new documented hallucination makes the tool more useful.

## Types of Contributions

### 1. Propose a Scenario (Most Valuable)

Open an issue with the **"New Scenario"** template or submit a PR that adds an entry to `src/data/scenarios.json`.

**Criteria for a good scenario:**
- The AI error must be real and reproducible (test it yourself)
- The trap should be subtle — not too obvious, not incomprehensible
- The "correct prompt" must actually fix the error
- The two incorrect prompts must seem plausible

### 2. Report a Bug

Open an issue with the **"Bug Report"** template. Include:
- Browser and version
- Steps to reproduce
- Expected vs observed behavior

### 3. Improve the Code

Fork, create a branch, and submit a PR. Read the conventions below.

---

## Scenario Format

Each scenario in `src/data/scenarios.json` must follow this schema:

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

**Validate before committing:**
```bash
python scripts/validate-scenarios.py
```

---

## Conventions

- **Language**: code, comments, and content are all in English
- **Commits**: format `type: description` (e.g. `feat: add new sycophancy scenario`)
- **Branches**: `feat/feature-name`, `fix/bug-name`, `scenario/scenario-name`
- **PRs**: one PR = one thing. Don't mix scenarios and refactoring.

## Review Process

Scenario PRs are reviewed by at least one maintainer to verify:
- Pedagogical accuracy
- Reproducibility of the error
- Quality of explanations

All contributions are under the MIT license, same as the rest of the project.
