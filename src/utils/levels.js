export const LEVELS = [
  { min: 0,  max: 39,  label: 'Novice',            emoji: '🌱', habilitation: 'LEVEL 0',                 color: '#6B7280' },
  { min: 40, max: 59,  label: 'Aware User',         emoji: '🔍', habilitation: 'LEVEL 1',                 color: '#2563EB' },
  { min: 60, max: 74,  label: 'AI Practitioner',    emoji: '⚡', habilitation: 'LEVEL 2',                 color: '#7C3AED' },
  { min: 75, max: 89,  label: 'AI Expert',          emoji: '🎯', habilitation: 'LEVEL 3',                 color: '#059669' },
  { min: 90, max: 100, label: 'Prompt Master',      emoji: '🏆', habilitation: 'LEVEL 4 — TOP SECRET',    color: '#D4FF1A' },
];

/**
 * Get level from percentage score.
 * Score = (detectOk + fixOk) / (nbQuestions * 2) * 100
 */
export function getLevel(pct) {
  return LEVELS.find(l => pct >= l.min && pct <= l.max) || LEVELS[0];
}
