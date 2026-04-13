import P from '../../utils/palette';

const HIGHLIGHT_STYLES = {
  default: {
    border: 'rgba(107,40,217,.3)',
    bg: 'rgba(107,40,217,.2)',
    bubbleBd: 'rgba(107,40,217,.3)',
    tag: P.mist,
    glow: '0 4px 20px rgba(0,0,0,.25)',
  },
  bad: {
    border: 'rgba(239,68,68,.25)',
    bg: 'rgba(239,68,68,.13)',
    bubbleBd: 'rgba(239,68,68,.3)',
    tag: '#FCA5A5',
    glow: '0 4px 24px rgba(239,68,68,.12)',
  },
  good: {
    border: 'rgba(16,185,129,.25)',
    bg: 'rgba(16,185,129,.1)',
    bubbleBd: 'rgba(16,185,129,.28)',
    tag: '#6EE7B7',
    glow: '0 4px 24px rgba(16,185,129,.12)',
  },
};

function TypingDots() {
  return (
    <div style={{ display: 'flex', gap: 4, padding: '4px 0' }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: 6, height: 6, borderRadius: '50%',
          background: P.mist,
          animation: `dotBounce .8s ease-in-out ${i * 0.15}s infinite`,
        }} />
      ))}
    </div>
  );
}

/**
 * Messages format: [{ role: 'user'|'ai', text: string, highlight?, italic?, animate?, typing? }]
 */
export default function ChatWindow({ messages, highlight: globalHighlight }) {
  const lastAiMsg = [...messages].reverse().find(m => m.role === 'ai');
  const borderHighlight = globalHighlight || lastAiMsg?.highlight || 'default';
  const borderCol = HIGHLIGHT_STYLES[borderHighlight] || HIGHLIGHT_STYLES.default;

  return (
    <div style={{
      border: `1px solid ${borderCol.border}`,
      borderRadius: 14,
      overflow: 'hidden',
      marginBottom: 16,
      boxShadow: borderCol.glow,
      transition: 'border-color .4s, box-shadow .4s',
    }}>
      {/* Title bar */}
      <div style={{
        background: 'rgba(255,255,255,.04)',
        padding: '8px 14px',
        display: 'flex', alignItems: 'center', gap: 8,
        borderBottom: `1px solid rgba(255,255,255,.06)`,
      }}>
        <div style={{ display: 'flex', gap: 5 }}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map(c => (
            <div key={c} style={{
              width: 10, height: 10, borderRadius: '50%', background: c,
            }} />
          ))}
        </div>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10,
          color: 'rgba(196,181,253,.4)',
          letterSpacing: 1.5,
          flex: 1,
          textAlign: 'center',
          fontWeight: 500,
        }}>
          AI ASSISTANT
        </span>
        {/* Online indicator */}
        <div style={{
          width: 7, height: 7, borderRadius: '50%',
          background: '#4ADE80',
          animation: 'pulse 2s ease-in-out infinite',
        }} />
      </div>

      {/* Messages */}
      <div style={{
        padding: '14px 14px',
        display: 'flex', flexDirection: 'column', gap: 10,
        background: 'rgba(0,0,0,.12)',
      }}>
        {messages.map((msg, i) => {
          const col = HIGHLIGHT_STYLES[msg.highlight || 'default'] || HIGHLIGHT_STYLES.default;

          if (msg.role === 'user') {
            return (
              <div key={i} style={{
                display: 'flex', justifyContent: 'flex-end',
                animation: msg.animate ? 'fadeUp .3s ease' : undefined,
              }}>
                <div style={{
                  maxWidth: '82%',
                  background: 'rgba(107,40,217,.4)',
                  border: '1px solid rgba(107,40,217,.35)',
                  borderRadius: '16px 16px 4px 16px',
                  padding: '10px 14px',
                }}>
                  <p style={{
                    margin: 0, fontSize: 13.5,
                    color: 'rgba(242,238,255,.92)', lineHeight: 1.65,
                    fontStyle: msg.italic ? 'italic' : 'normal',
                  }}>{msg.text}</p>
                </div>
              </div>
            );
          } else {
            return (
              <div key={i} style={{
                display: 'flex', justifyContent: 'flex-start', gap: 8,
                animation: msg.animate ? 'slideDown .35s ease' : undefined,
              }}>
                {/* AI avatar */}
                <div style={{
                  width: 26, height: 26, borderRadius: 8,
                  background: msg.highlight === 'bad' ? 'rgba(239,68,68,.15)'
                    : msg.highlight === 'good' ? 'rgba(16,185,129,.15)'
                    : 'rgba(107,40,217,.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, marginTop: 2,
                  fontSize: 12,
                  transition: 'background .3s',
                }}>
                  ✦
                </div>
                <div style={{
                  maxWidth: '85%',
                  background: col.bg,
                  border: `1px solid ${col.bubbleBd}`,
                  borderRadius: '4px 16px 16px 16px',
                  padding: '10px 14px',
                  transition: 'background .3s, border-color .3s',
                }}>
                  {msg.typing ? (
                    <TypingDots />
                  ) : (
                    <p style={{
                      margin: 0, fontSize: 13.5,
                      color: 'rgba(242,238,255,.85)', lineHeight: 1.75,
                      whiteSpace: 'pre-line',
                    }}>{msg.text}</p>
                  )}
                </div>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
}
