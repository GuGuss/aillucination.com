import Glitch from '../mascot/Glitch';
import P from '../../utils/palette';

export default function HowToPlay({ onClose }) {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(9,8,15,.85)',
      zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 16,
      backdropFilter: 'blur(4px)',
    }}>
      <div style={{
        background: P.white,
        borderRadius: 20,
        padding: '28px 24px',
        maxWidth: 380, width: '100%',
        position: 'relative',
        maxHeight: '90vh',
        overflowY: 'auto',
      }}>
        {/* Close */}
        <button onClick={onClose} style={{
          position: 'absolute', top: 16, right: 16,
          background: 'transparent', border: 'none',
          fontSize: 20, cursor: 'pointer', color: '#9CA3AF', lineHeight: 1,
        }}>✕</button>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Glitch size={56} />
          <h2 style={{
            margin: '12px 0 4px', fontSize: 22, fontWeight: 800,
            color: P.void, letterSpacing: '-.5px',
          }}>
            How to Play
          </h2>
          <p style={{ margin: 0, fontSize: 14, color: '#6B7280' }}>
            Neutralize 5 daily targets
          </p>
        </div>

        {/* Steps — compact */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
          {[
            { n: '01', icon: '🔍', title: 'Spot the error', desc: 'Read an AI response and find what\'s wrong.' },
            { n: '02', icon: '🛠', title: 'Fix the prompt', desc: 'Pick the prompt that avoids the mistake.' },
            { n: '03', icon: '📊', title: 'Learn why', desc: 'See what your prompt gets and why it works.' },
          ].map(s => (
            <div key={s.n} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: P.signal, color: P.white,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 15, flexShrink: 0,
              }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: P.void }}>{s.title}</div>
                <div style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.45 }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Outcomes — simplified to single row */}
        <div style={{
          display: 'flex', gap: 8, marginBottom: 24,
        }}>
          {[
            { icon: '✓', label: 'Neutralized', desc: 'Both correct', bg: '#ECFDF5', bd: '#34D399', c: '#059669' },
            { icon: '~', label: 'Partial', desc: 'One correct', bg: '#FFFBEB', bd: '#FDE68A', c: '#D97706' },
            { icon: '✗', label: 'Missed', desc: 'None correct', bg: '#FEF2F2', bd: '#FECACA', c: '#DC2626' },
          ].map(r => (
            <div key={r.label} style={{
              flex: 1, textAlign: 'center',
              background: r.bg, border: `1.5px solid ${r.bd}`,
              borderRadius: 10, padding: '10px 6px',
            }}>
              <div style={{ fontSize: 20, fontWeight: 900, color: r.c }}>{r.icon}</div>
              <div style={{
                fontSize: 11, fontWeight: 700, color: r.c,
                fontFamily: "'JetBrains Mono', monospace",
                marginTop: 2,
              }}>{r.label}</div>
              <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 1 }}>{r.desc}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button onClick={onClose} style={{
          width: '100%', padding: '14px', borderRadius: 12,
          border: 'none', background: P.signal, color: P.white,
          fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
        }}>
          Let's go →
        </button>
      </div>
    </div>
  );
}
