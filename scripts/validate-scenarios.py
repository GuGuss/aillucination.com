#!/usr/bin/env python3
"""Validate src/data/scenarios.json against the Aillucination schema.

Uses only Python stdlib. Exit 0 on success, exit 1 on any validation error.
"""

import json
import re
import sys
from pathlib import Path

VALID_CATEGORIES = {
    "factual_error",
    "source_fabrication",
    "code_hallucination",
    "context_drift",
    "reasoning_error",
    "manifest_incoherence",
}

CATEGORY_COLORS = {
    "factual_error": "#7C3AED",
    "source_fabrication": "#DC2626",
    "code_hallucination": "#0D9488",
    "context_drift": "#D97706",
    "reasoning_error": "#2563EB",
    "manifest_incoherence": "#DB2777",
}

REQUIRED_FIELDS = [
    "id",
    "category",
    "categoryLabel",
    "color",
    "icon",
    "prompt",
    "aiResponse",
    "detectQ",
    "detectChoices",
    "trapExp",
    "fixQ",
    "fixChoices",
    "tip",
]

TEXT_FIELDS = [
    "id",
    "category",
    "categoryLabel",
    "color",
    "icon",
    "prompt",
    "aiResponse",
    "detectQ",
    "trapExp",
    "fixQ",
    "tip",
]

DETECT_IDS = {"a", "b", "c", "d"}
FIX_IDS = {"a", "b", "c"}

HEX_COLOR_RE = re.compile(r"^#[0-9A-Fa-f]{6}$")
SNAKE_CASE_RE = re.compile(r"^[a-z][a-z0-9]*(_[a-z0-9]+)*$")


def validate_scenario(scenario: dict, index: int, seen_ids: set[str]) -> list[str]:
    """Validate a single scenario. Returns a list of error strings."""
    errors: list[str] = []
    sid = scenario.get("id", f"<index {index}>")

    def err(msg: str) -> None:
        errors.append(f"  [{sid}] {msg}")

    # 1. Required fields
    for field in REQUIRED_FIELDS:
        if field not in scenario:
            err(f"missing required field '{field}'")
    # Stop early if critical fields are missing
    if errors:
        return errors

    # 2. id: unique and snake_case
    if not isinstance(sid, str) or not SNAKE_CASE_RE.match(sid):
        err(f"id '{sid}' is not valid snake_case")
    if sid in seen_ids:
        err(f"duplicate id '{sid}'")
    seen_ids.add(sid)

    # 3. No empty strings for text fields
    for field in TEXT_FIELDS:
        val = scenario.get(field)
        if not isinstance(val, str):
            err(f"'{field}' must be a string, got {type(val).__name__}")
        elif val.strip() == "":
            err(f"'{field}' must not be empty")

    # 4. category must be one of the 6 valid values
    category = scenario.get("category", "")
    if category not in VALID_CATEGORIES:
        err(f"invalid category '{category}' — must be one of: {', '.join(sorted(VALID_CATEGORIES))}")

    # 5. color must be a valid hex color
    color = scenario.get("color", "")
    if not HEX_COLOR_RE.match(color):
        err(f"invalid color '{color}' — must be a hex color like #7C3AED")

    # 6. color must match category
    if category in CATEGORY_COLORS and color != CATEGORY_COLORS[category]:
        err(
            f"color mismatch: category '{category}' should have color "
            f"'{CATEGORY_COLORS[category]}', got '{color}'"
        )

    # 7. detectChoices: exactly 4 items, exactly 1 correct, valid IDs
    detect = scenario.get("detectChoices", [])
    if not isinstance(detect, list):
        err("'detectChoices' must be a list")
    else:
        if len(detect) != 4:
            err(f"'detectChoices' must have exactly 4 items, got {len(detect)}")

        detect_correct = 0
        detect_ids_seen = set()
        for i, choice in enumerate(detect):
            cid = choice.get("id", "")
            if cid not in DETECT_IDS:
                err(f"detectChoices[{i}].id '{cid}' invalid — must be one of: a, b, c, d")
            if cid in detect_ids_seen:
                err(f"detectChoices has duplicate id '{cid}'")
            detect_ids_seen.add(cid)

            if not isinstance(choice.get("text", ""), str) or not choice.get("text", "").strip():
                err(f"detectChoices[{i}].text must be a non-empty string")

            if not isinstance(choice.get("correct"), bool):
                err(f"detectChoices[{i}].correct must be a boolean")
            elif choice["correct"]:
                detect_correct += 1

        if detect_correct != 1:
            err(f"'detectChoices' must have exactly 1 correct answer, got {detect_correct}")

    # 8. fixChoices: exactly 3 items, exactly 1 correct, valid IDs
    fix = scenario.get("fixChoices", [])
    if not isinstance(fix, list):
        err("'fixChoices' must be a list")
    else:
        if len(fix) != 3:
            err(f"'fixChoices' must have exactly 3 items, got {len(fix)}")

        fix_correct = 0
        fix_ids_seen = set()
        for i, choice in enumerate(fix):
            cid = choice.get("id", "")
            if cid not in FIX_IDS:
                err(f"fixChoices[{i}].id '{cid}' invalid — must be one of: a, b, c")
            if cid in fix_ids_seen:
                err(f"fixChoices has duplicate id '{cid}'")
            fix_ids_seen.add(cid)

            if not isinstance(choice.get("text", ""), str) or not choice.get("text", "").strip():
                err(f"fixChoices[{i}].text must be a non-empty string")

            if not isinstance(choice.get("correct"), bool):
                err(f"fixChoices[{i}].correct must be a boolean")
            elif choice["correct"]:
                fix_correct += 1

            # fixChoices require aiResponse and why
            if not isinstance(choice.get("aiResponse", ""), str) or not choice.get("aiResponse", "").strip():
                err(f"fixChoices[{i}].aiResponse must be a non-empty string")
            if not isinstance(choice.get("why", ""), str) or not choice.get("why", "").strip():
                err(f"fixChoices[{i}].why must be a non-empty string")

        if fix_correct != 1:
            err(f"'fixChoices' must have exactly 1 correct answer, got {fix_correct}")

    return errors


def main() -> int:
    repo_root = Path(__file__).resolve().parent.parent
    scenarios_path = repo_root / "src" / "data" / "scenarios.json"

    if not scenarios_path.exists():
        print(f"ERROR: File not found: {scenarios_path}")
        return 1

    # 1. Valid JSON
    try:
        with open(scenarios_path, encoding="utf-8") as f:
            data = json.load(f)
    except json.JSONDecodeError as e:
        print(f"ERROR: Invalid JSON in {scenarios_path}: {e}")
        return 1

    # 2. Must be a list
    if not isinstance(data, list):
        print(f"ERROR: Expected a JSON array, got {type(data).__name__}")
        return 1

    if len(data) == 0:
        print("ERROR: scenarios.json is empty (no scenarios)")
        return 1

    # Validate each scenario
    all_errors: list[str] = []
    seen_ids: set[str] = set()

    for i, scenario in enumerate(data):
        if not isinstance(scenario, dict):
            all_errors.append(f"  [index {i}] expected an object, got {type(scenario).__name__}")
            continue
        errors = validate_scenario(scenario, i, seen_ids)
        all_errors.extend(errors)

    # Summary
    print(f"Validated {len(data)} scenarios from {scenarios_path.name}")

    # Category breakdown
    categories: dict[str, int] = {}
    for s in data:
        if isinstance(s, dict):
            cat = s.get("category", "<unknown>")
            categories[cat] = categories.get(cat, 0) + 1
    for cat in sorted(categories):
        print(f"  {cat}: {categories[cat]}")

    if all_errors:
        print(f"\nFOUND {len(all_errors)} ERROR(S):\n")
        for e in all_errors:
            print(e)
        return 1

    print("\nAll scenarios valid.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
