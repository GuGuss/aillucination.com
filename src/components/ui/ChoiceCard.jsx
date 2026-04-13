import { useState } from 'react';

const STATE_STYLES = {
  idle: {
    bg: 'rgba(255,255,255,.04)', bd: 'rgba(255,255,255,.1)',
    numBg: 'rgba(255,255,255,.08)', numC: 'rgba(255,255,255,.5)',
    tc: 'rgba(242,238,255,.78)', cur: 'pointer',
    hoverBg: 'rgba(255,255,255,.07)', hoverBd: 'rgba(107,40,217,.3)',
  },
  correct: {
    bg: 'rgba(16,185,129,.12)', bd: 'rgba(52,211,153,.45)',
    numBg: '#10B981', numC: '#FFFFFF',
    tc: 'rgba(167,243,208,.92)', cur: 'default',
  },
  wrong: {
    bg: 'rgba(239,68,68,.1)', bd: 'rgba(239,68,68,.35)',
    numBg: '#EF4444', numC: '#FFFFFF',
    tc: 'rgba(252,165,165,.85)', cur: 'default',
  },
  dim: {
    bg: 'rgba(255,255,255,.02)', bd: 'rgba(255,255,255,.05)',
    numBg: 'rgba(255,255,255,.05)', numC: 'rgba(255,255,255,.18)',
    tc: 'rgba(255,255,255,.22)', cur: 'default',
  },
};

export default function ChoiceCard({ text, index, onClick, state = 'idle' }) {
  const [hovered, setHovered] = useState(false);
  const s = STATE_STYLES[state] || STATE_STYLES.idle;
  const isIdle = state === 'idle';
  const isRevealed = state === 'correct' || state === 'wrong';

  return (
    <button
      onClick={() => isIdle && onClick?.()}
      onMouseEnter={() => isIdle && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 14,
        background: isIdle && hovered ? s.hoverBg : s.bg,
        border: `1.5px solid ${isIdle && hovered ? s.hoverBd : s.bd}`,
        borderRadius: 14,
        padding: '14px 16px',
        textAlign: 'left',
        cursor: s.cur,
        fontFamily: 'inherit',
        width: '100%',
        transition: 'all .2s ease',
        transform: isIdle && hovered ? 'translateY(-1px)' : 'none',
        boxShadow: isIdle && hovered ? '0 4px 16px rgba(107,40,217,.12)' : 'none',
        animation: isRevealed ? 'correctPop .3s ease' : undefined,
      }}
    >
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: s.numBg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        transition: 'all .25s ease',
      }}>
        <span style={{
          fontSize: 13, fontWeight: 800,
          fontFamily: "'JetBrains Mono', monospace",
          color: s.numC,
          transition: 'color .2s',
        }}>
          {state === 'correct' ? '✓' : state === 'wrong' ? '✗' : String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <span style={{
        fontSize: 14, lineHeight: 1.55,
        color: s.tc, fontWeight: 500,
        transition: 'color .2s',
      }}>
        {text}
      </span>
    </button>
  );
}
