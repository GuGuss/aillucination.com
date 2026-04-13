import Glitch from '../mascot/Glitch';
import P from '../../utils/palette';

const STEPS = [
  { n: '01', title: 'Spot the error', desc: 'Read the prompt and the AI response. Identify what error the AI is making.' },
  { n: '02', title: 'Fix the prompt', desc: 'Choose among 3 alternative prompts. Only one truly avoids the error.' },
  { n: '03', title: 'Analyze the result', desc: 'See the response your prompt would have gotten, and why it works or not.' },
];

const RESULT_TYPES = [
  { bg: '#ECFDF5', bd: '#34D399', icon: '✓', label: 'NEUTRALIZED', c: '#065F46', iconC: '#059669', desc: 'Detected + prompt fixed' },
  { bg: '#FFFBEB', bd: '#FDE68A', icon: '~', label: 'PARTIAL', c: '#92400E', iconC: '#D97706', desc: 'Only detected or fixed' },
  { bg: '#FEF2F2', bd: '#FECACA', icon: '✗', label: 'MISSED', c: '#991B1B', iconC: '#DC2626', desc: 'Neither detected nor fixed' },
];

const CATEGORIES = [
  { c: '#7C3AED', l: 'Factual Error', d: "The AI invents facts" },
  { c: '#DC2626', l: 'Source Fabrication', d: "The AI invents references" },
  { c: '#0D9488', l: 'Code Hallucination', d: "The AI generates incorrect code" },
  { c: '#D97706', l: 'Context Drift', d: "The AI goes off context" },
  { c: '#2563EB', l: 'Reasoning Error', d: "The AI makes logic errors" },
  { c: '#DB2777', l: 'Manifest Incoherence', d: "The AI contradicts itself" },
];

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
        maxWidth: 420, width: '100%',
        position: 'relative',
        maxHeight: '90vh',
        overflowY: 'auto',
      }}>
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: 16, right: 16,
            background: 'transparent', border: 'none',
            fontSize: 20, cursor: 'pointer', color: '#9CA3AF', lineHeight: 1,
          }}
        >✕</button>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <Glitch size={44} />
          <div>
            <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: P.void, letterSpacing: '-.5px' }}>
              How to Play
            </h2>
            <p style={{ margin: 0, fontSize: 13, color: '#6B7280', marginTop: 2 }}>
              5 targets to neutralize per mission
            </p>
          </div>
        </div>

        {/* Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 22 }}>
          {STEPS.map(s => (
            <div key={s.n} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: P.signal, color: P.white,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 800, flexShrink: 0,
                fontFamily: "'JetBrains Mono', monospace",
              }}>{s.n}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: P.void }}>{s.title}</div>
                <div style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.5, marginTop: 2 }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Results legend */}
        <div style={{ background: P.ghost, borderRadius: 14, padding: '16px 18px', marginBottom: 20 }}>
          <div style={{
            fontSize: 11, fontWeight: 700, color: P.signal,
            letterSpacing: 2, textTransform: 'uppercase', marginBottom: 14,
            fontFamily: "'JetBrains Mono', monospace",
          }}>Possible outcomes</div>
          {RESULT_TYPES.map(r => (
            <div key={r.label} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: r.bg, border: `1.5px solid ${r.bd}`,
              borderRadius: 9, padding: '8px 12px', marginBottom: 8,
            }}>
              <span style={{ fontSize: 18, fontWeight: 900, width: 22, textAlign: 'center', color: r.iconC }}>{r.icon}</span>
              <div>
                <span style={{
                  fontSize: 12, fontWeight: 800, color: r.c,
                  fontFamily: "'JetBrains Mono', monospace", letterSpacing: 0.5,
                }}>{r.label}</span>
                <span style={{ fontSize: 12, color: '#6B7280', marginLeft: 8 }}>{r.desc}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Categories */}
        <div style={{ marginBottom: 22 }}>
          <div style={{
            fontSize: 11, fontWeight: 700, color: '#9CA3AF',
            letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12,
            fontFamily: "'JetBrains Mono', monospace",
          }}>6 error categories</div>
          {CATEGORIES.map(cat => (
            <div key={cat.l} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '6px 0',
              borderBottom: '1px solid rgba(107,40,217,.06)',
            }}>
              <div style={{
                width: 8, height: 8, borderRadius: '50%',
                background: cat.c, flexShrink: 0,
              }} />
              <div style={{ fontSize: 13, fontWeight: 600, color: P.void, flex: 1 }}>{cat.l}</div>
              <div style={{ fontSize: 12, color: '#9CA3AF' }}>{cat.d}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={onClose}
          style={{
            width: '100%', padding: '14px', borderRadius: 12,
            border: 'none', background: P.signal, color: P.white,
            fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
          }}
        >
          Start →
        </button>
      </div>
    </div>
  );
}
