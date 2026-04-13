const STREAK_KEY = 'aillucination-streak';
const PLAYED_KEY = 'aillucination-played';
const AGENT_KEY = 'aillucination-agent';
const HISTORY_KEY = 'aillucination-history';

// --- Streak ---

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // localStorage unavailable (private browsing, etc.)
  }
}

export function loadStreak() {
  return readJSON(STREAK_KEY, { count: 0, lastKey: null });
}

/**
 * Update streak after completing a mission.
 * - Same day → count unchanged
 * - Yesterday → count + 1
 * - Older → reset to 1
 */
export function saveStreak(todayKey, yesterdayKey) {
  const prev = loadStreak();
  let count;
  if (prev.lastKey === todayKey) {
    count = prev.count; // already played today
  } else if (prev.lastKey === yesterdayKey) {
    count = prev.count + 1; // consecutive day
  } else {
    count = 1; // streak broken or first play
  }
  const next = { count, lastKey: todayKey };
  writeJSON(STREAK_KEY, next);
  return next;
}

// --- Played data (first-time flags) ---

export function loadPlayed() {
  return readJSON(PLAYED_KEY, { shownHowTo: false });
}

export function savePlayed(data) {
  writeJSON(PLAYED_KEY, data);
}

// --- Agent name ---

export function loadAgentName() {
  try {
    return localStorage.getItem(AGENT_KEY) || 'Agent X';
  } catch {
    return 'Agent X';
  }
}

export function saveAgentName(name) {
  try {
    localStorage.setItem(AGENT_KEY, name);
  } catch {}
}

// --- History ---

/**
 * Load all historical answers.
 * Returns: { [category]: { label, color, detectOk: number, fixOk: number, total: number } }
 */
export function loadHistory() {
  return readJSON(HISTORY_KEY, {});
}

/**
 * Save a mission's answers into cumulative history.
 * @param {Array} answers - [{ category, categoryLabel, color, detectOk: bool, fixOk: bool }]
 */
export function saveHistory(answers) {
  const history = loadHistory();
  for (const a of answers) {
    if (!history[a.category]) {
      history[a.category] = { label: a.categoryLabel, color: a.color, detectOk: 0, fixOk: 0, total: 0 };
    }
    history[a.category].total++;
    if (a.detectOk) history[a.category].detectOk++;
    if (a.fixOk) history[a.category].fixOk++;
  }
  writeJSON(HISTORY_KEY, history);
  return history;
}
