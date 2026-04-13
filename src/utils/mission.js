import scenarios from '../data/scenarios.json';
import { dayOfYear } from './dates.js';

/**
 * Category metadata — descriptions for the mission header.
 */
const CATEGORY_META = {
  factual_error:        { desc: "The AI invents facts that seem true" },
  source_fabrication:   { desc: "The AI fabricates references and sources" },
  code_hallucination:   { desc: "The AI generates outdated or incorrect code" },
  context_drift:        { desc: "The AI exceeds or distorts the provided context" },
  reasoning_error:      { desc: "The AI makes logic or calculation errors" },
  manifest_incoherence: { desc: "The AI contradicts itself or produces incoherent content" },
};

/** All unique category IDs in stable order */
const ALL_CATEGORIES = [
  'factual_error',
  'source_fabrication',
  'code_hallucination',
  'context_drift',
  'reasoning_error',
  'manifest_incoherence',
];

/** Group scenarios by category */
function groupByCategory() {
  const groups = {};
  for (const s of scenarios) {
    if (!groups[s.category]) groups[s.category] = [];
    groups[s.category].push(s);
  }
  return groups;
}

/**
 * Simple seeded pseudo-random (mulberry32).
 * Returns a function that yields 0..1 on each call.
 */
function seededRandom(seed) {
  let t = seed + 0x6D2B79F5;
  return function () {
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Fisher-Yates shuffle using a seeded random function.
 * Returns a new shuffled array (does not mutate).
 */
function shuffleArray(arr, rand) {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Get today's mission: 5 scenarios, one per category (5 of 6 categories).
 * Deterministic by date so every player gets the same mission.
 * Choices are shuffled so the correct answer isn't always in the same position.
 */
export function getDailyMission(date = new Date()) {
  const day = dayOfYear(date);
  const year = date.getFullYear();
  const seed = year * 1000 + day;
  const rand = seededRandom(seed);

  const groups = groupByCategory();

  // Pick 5 of 6 categories — rotate which one is excluded
  const excludeIdx = day % ALL_CATEGORIES.length;
  const todayCategories = ALL_CATEGORIES.filter((_, i) => i !== excludeIdx);

  // For each category, pick one scenario deterministically
  const questions = todayCategories.map((cat, idx) => {
    const pool = groups[cat];
    const scenarioIdx = Math.floor(rand() * pool.length);
    const scenario = pool[scenarioIdx];
    return {
      ...scenario,
      // Shuffle choices so the correct answer position varies
      detectChoices: shuffleArray(scenario.detectChoices, rand),
      fixChoices: shuffleArray(scenario.fixChoices, rand),
      catDesc: CATEGORY_META[cat]?.desc || '',
      num: String(idx + 1).padStart(2, '0'),
    };
  });

  return questions;
}

/**
 * Get all category metadata for display (pills, how-to-play, etc.)
 */
export function getAllCategories() {
  const groups = groupByCategory();
  return ALL_CATEGORIES.map(cat => {
    const sample = groups[cat][0];
    return {
      id: cat,
      label: sample.categoryLabel,
      color: sample.color,
      icon: sample.icon,
      desc: CATEGORY_META[cat]?.desc || '',
    };
  });
}
