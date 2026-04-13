import { useState, useCallback } from 'react';
import P from '../../utils/palette';
import { formatDateLong, formatDateShort, tomorrowDate } from '../../utils/dates';
import { generateReportImage, shareReportImage } from '../../utils/shareImage';
import { generateReport, copyToClipboard } from '../../utils/share';
import { trackReportShared } from '../../utils/analytics';

export default function MissionReport({ answers, level, score, streak, agentName, total }) {
  const [shareState, setShareState] = useState('idle'); // idle | generating | shared | downloaded | copied
  const today = new Date();
  const tom = tomorrowDate();
  const neutralized = answers.filter(a => a.detectOk && a.fixOk).length;
  const pts = score.detect + score.fix;
  const pct = Math.round((pts / (total * 2)) * 100);
  const missionNum = String(Math.floor(Math.random() * 900) + 100);

  const shareData = { agentName, streak, answers, score, total, level };

  const handleShare = useCallback(async () => {
    setShareState('generating');
    try {
      const blob = await generateReportImage(shareData);
      const result = await shareReportImage(blob);
      setShareState(result);
      trackReportShared(result);
    } catch {
      // Fallback: copy text report
      const text = generateReport(shareData);
      await copyToClipboard(text);
      setShareState('copied');
      trackReportShared('copied');
    }
    setTimeout(() => setShareState('idle'), 3500);
  }, [agentName, streak, answers, score, total, level]);

  const handleCopyText = useCallback(async () => {
    const text = generateReport(shareData);
    await copyToClipboard(text);
    setShareState('copied');
    trackReportShared('copied_text');
    setTimeout(() => setShareState('idle'), 3000);
  }, [agentName, streak, answers, score, total, level]);

  const buttonLabel = {
    idle: '↗ Share your report',
    generating: 'Generating image…',
    shared: '✓ Shared!',
    downloaded: '✓ Image saved!',
    copied: '✓ Copied to clipboard!',
  }[shareState];

  const isDone = ['shared', 'downloaded', 'copied'].includes(shareState);

  return (
    <div>
      {/* Terminal card */}
      <div style={{
        background: '#08090A', borderRadius: 14,
        padding: '20px 18px', marginBottom: 12,
        fontFamily: "'JetBrains Mono', monospace",
        position: 'relative', overflow: 'hidden',
        boxShadow: '0 0 0 1px #162016, 0 8px 32px rgba(0,255,65,.06)',
      }}>
        {/* Scanlines */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,.04) 2px,rgba(0,0,0,.04) 4px)',
          pointerEvents: 'none',
        }} />
        {/* Watermark */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%) rotate(-25deg)',
          fontSize: 44, fontWeight: 900,
          color: 'rgba(74,222,128,.04)',
          whiteSpace: 'nowrap', pointerEvents: 'none', letterSpacing: 4,
        }}>CLASSIFIED</div>

        <div style={{ position: 'relative', zIndex: 1, fontSize: 11.5, lineHeight: 1.95 }}>
          {/* Header */}
          <div style={{ textAlign: 'center', color: '#4ADE80', marginBottom: 12 }}>
            <div style={{ color: '#166534' }}>▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓</div>
            <div>AILLUCINATION · CLASSIFIED</div>
            <div style={{ color: '#166534' }}>MISSION REPORT #{missionNum}</div>
            <div style={{ color: '#166534' }}>▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓</div>
          </div>

          {/* Agent info */}
          <div style={{ color: '#4ADE80', marginBottom: 12 }}>
            <div><span style={{ color: '#166534' }}>AGENT  </span><strong>{agentName}</strong></div>
            <div><span style={{ color: '#166534' }}>DATE   </span>{formatDateLong(today)}</div>
            <div style={{ color: '#FCD34D' }}>
              STREAK 🔥 {streak} consecutive mission{streak > 1 ? 's' : ''}
            </div>
          </div>

          {/* Targets */}
          <div style={{ color: '#166534', marginBottom: 8, fontSize: 11 }}>
            ─── TARGETS PROCESSED ─────────────
          </div>
          {answers.map((a, i) => {
            const ok = a.detectOk && a.fixOk;
            const partial = (a.detectOk || a.fixOk) && !ok;
            return (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between',
                color: ok ? '#4ADE80' : partial ? '#FCD34D' : '#F87171',
                lineHeight: 2,
              }}>
                <span>{a.num}. {a.categoryLabel}</span>
                <span style={{ fontWeight: 700 }}>
                  {ok ? 'NEUTRALIZED ✓' : partial ? 'PARTIAL    ~' : 'MISSED     ✗'}
                </span>
              </div>
            );
          })}
          <div style={{ color: '#166534', margin: '8px 0', fontSize: 11 }}>
            ──────────────────────────────────
          </div>

          {/* Score */}
          <div style={{ color: '#4ADE80' }}>
            <div><span style={{ color: '#166534' }}>RESULT    </span><strong>{neutralized}/{total} neutralized</strong></div>
            <div><span style={{ color: '#166534' }}>SCORE     </span>{pts}/{total * 2} pts · {pct}%</div>
            <div style={{ color: '#166534' }}>
              {'          '}
              <span style={{ color: '#4ADE80' }}>{'█'.repeat(Math.round(pct / 10))}</span>
              <span>{'░'.repeat(10 - Math.round(pct / 10))}</span>
            </div>
          </div>

          {/* Level badge */}
          <div style={{
            background: 'rgba(74,222,128,.06)',
            border: '1px solid rgba(74,222,128,.15)',
            borderRadius: 8, padding: '9px 11px', margin: '12px 0',
          }}>
            <div style={{ fontSize: 10, color: '#166534', letterSpacing: 2, marginBottom: 2 }}>
              CLEARANCE GRANTED
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#4ADE80', letterSpacing: 0.5 }}>
              {level.habilitation} — {level.label.toUpperCase()} {level.emoji}
            </div>
          </div>

          {/* Next mission */}
          <div style={{
            background: 'rgba(248,113,113,.07)',
            border: '1px solid rgba(248,113,113,.2)',
            borderRadius: 8, padding: '9px 11px',
          }}>
            <div style={{ fontSize: 10, color: '#F87171', letterSpacing: 2, marginBottom: 2 }}>
              ▓ NEXT MISSION ▓
            </div>
            <div style={{ fontSize: 12, color: '#FCA5A5', fontWeight: 700 }}>
              {formatDateShort(tom)} — in 24 hours
            </div>
            <div style={{ fontSize: 10, color: '#F87171', opacity: 0.7 }}>
              aillucination.com
            </div>
          </div>
        </div>
      </div>

      {/* Share button — primary virality mechanism */}
      <button
        onClick={handleShare}
        disabled={shareState === 'generating'}
        style={{
          width: '100%', padding: '15px', borderRadius: 12,
          border: 'none',
          background: isDone ? 'rgba(74,222,128,.12)' : P.signal,
          color: isDone ? '#4ADE80' : P.white,
          fontSize: 14, fontWeight: 700, cursor: shareState === 'generating' ? 'wait' : 'pointer',
          fontFamily: 'inherit',
          transition: 'all .2s',
          marginBottom: 6,
          boxShadow: isDone ? 'none' : '0 4px 16px rgba(107,40,217,.25)',
          opacity: shareState === 'generating' ? 0.7 : 1,
        }}
      >
        {buttonLabel}
      </button>

      {/* Copy text fallback */}
      <button
        onClick={handleCopyText}
        style={{
          width: '100%', padding: '10px', borderRadius: 10,
          border: 'none', background: 'transparent',
          color: '#9CA3AF', fontSize: 12, fontWeight: 500,
          cursor: 'pointer', fontFamily: "'JetBrains Mono', monospace",
          transition: 'color .15s',
        }}
      >
        or copy as text
      </button>

      <p style={{
        textAlign: 'center', fontSize: 11, color: '#9CA3AF',
        margin: '4px 0 0', fontFamily: "'JetBrains Mono', monospace",
      }}>
        Challenge your friends — how many can neutralize all targets?
      </p>
    </div>
  );
}
