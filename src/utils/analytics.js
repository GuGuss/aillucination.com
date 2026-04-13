import { track } from '@vercel/analytics';

/**
 * Lightweight event tracking for key user actions.
 * All events are privacy-friendly (no PII, no cookies).
 *
 * Events tracked:
 * - mission_started: user clicks "Start the mission"
 * - question_detected: user answers detect phase (correct/wrong)
 * - question_fixed: user answers fix phase (correct/wrong)
 * - mission_completed: user finishes all 5 questions (with score %)
 * - report_shared: user clicks share button (method: share/download/copy)
 * - howto_opened: user opens how-to-play modal
 */

export function trackMissionStarted() {
  track('mission_started');
}

export function trackDetect(correct, category) {
  track('question_detected', { correct: String(correct), category });
}

export function trackFix(correct, category) {
  track('question_fixed', { correct: String(correct), category });
}

export function trackMissionCompleted(pct, level, neutralized, total) {
  track('mission_completed', {
    score_pct: String(pct),
    level,
    neutralized: String(neutralized),
    total: String(total),
  });
}

export function trackReportShared(method) {
  track('report_shared', { method }); // 'shared' | 'downloaded' | 'copied'
}

export function trackHowToOpened() {
  track('howto_opened');
}
