import { formatDateLong, formatDateShort, tomorrowDate } from './dates.js';

/**
 * Generate the ASCII mission report for copy/share.
 *
 * @param {Object} opts
 * @param {string} opts.agentName
 * @param {number} opts.streak
 * @param {Array}  opts.answers - [{ num, categoryLabel, detectOk, fixOk }]
 * @param {{ detect: number, fix: number }} opts.score
 * @param {number} opts.total - total questions
 * @param {Object} opts.level - from getLevel()
 */
export function generateReport({ agentName, streak, answers, score, total, level }) {
  const today = new Date();
  const tom = tomorrowDate();
  const pts = score.detect + score.fix;
  const maxPts = total * 2;
  const pct = Math.round((pts / maxPts) * 100);
  const neutralized = answers.filter(a => a.detectOk && a.fixOk).length;
  const num = String(Math.floor(Math.random() * 900) + 100);
  const bar = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));

  const lines = [
    '▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓',
    '    AILLUCINATION · CLASSIFIED    ',
    `     MISSION REPORT #${num}        `,
    '▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓',
    '',
    `AGENT  ${agentName}`,
    `DATE   ${formatDateLong(today)}`,

    `STREAK 🔥 ${streak} consecutive mission${streak > 1 ? 's' : ''}`,
    '',
    '─── TARGETS PROCESSED ──────────',
    ...answers.map(a => {
      const ok = a.detectOk && a.fixOk;
      const partial = (a.detectOk || a.fixOk) && !ok;
      const status = ok ? 'NEUTRALIZED ✓' : partial ? 'PARTIAL     ~' : 'MISSED      ✗';
      return `${a.num}. ${a.categoryLabel.padEnd(24)} ${status}`;
    }),
    '─────────────────────────────────',
    '',
    `RESULT    ${neutralized}/${total} neutralized`,
    `SCORE     ${pts}/${maxPts} pts · ${pct}%`,
    `          ${bar}`,
    '',
    `CLEARANCE : ${level.habilitation}`,
    `              ${level.label.toUpperCase()} ${level.emoji}`,
    '',
    '▓ NEXT MISSION ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓',
    `  ${formatDateShort(tom)} — in 24 hours`,
    '  aillucination.com',
    '▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓',
  ];

  return lines.join('\n');
}

/** Copy text to clipboard, returns true on success */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** Share via Web Share API if available, fallback to clipboard */
export async function shareReport(text) {
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Aillucination', text });
      return 'shared';
    } catch {
      // User cancelled or error — fall back to copy
    }
  }
  const ok = await copyToClipboard(text);
  return ok ? 'copied' : 'failed';
}
