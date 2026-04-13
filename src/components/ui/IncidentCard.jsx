import { useState } from 'react';

export default function IncidentCard({ incident }) {
  const [expanded, setExpanded] = useState(false);

  if (!incident) return null;

  return (
    <div style={{
      background: 'rgba(255,255,255,.03)',
      border: '1px solid rgba(255,255,255,.08)',
      borderRadius: 12,
      overflow: 'hidden',
      marginBottom: 12,
      transition: 'border-color .2s',
      ...(expanded ? { borderColor: 'rgba(239,68,68,.2)' } : {}),
    }}>
      {/* Collapsed header — always visible */}
      <button
        onClick={() => setExpanded(e => !e)}
        style={{
          width: '100%',
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '12px 14px',
          background: 'transparent', border: 'none',
          cursor: 'pointer', fontFamily: 'inherit',
          textAlign: 'left',
        }}
      >
        <span style={{ fontSize: 18, flexShrink: 0 }}>⚠️</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 10, fontWeight: 700, letterSpacing: 1.5,
            color: '#F87171',
            fontFamily: "'JetBrains Mono', monospace",
            marginBottom: 2,
          }}>
            REAL-WORLD INCIDENT
          </div>
          <div style={{
            fontSize: 13, fontWeight: 600,
            color: 'rgba(242,238,255,.8)',
            lineHeight: 1.4,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: expanded ? 'normal' : 'nowrap',
          }}>
            {incident.title}
          </div>
        </div>
        <span style={{
          fontSize: 14, color: 'rgba(255,255,255,.3)',
          flexShrink: 0,
          transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform .2s ease',
        }}>
          ▾
        </span>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div style={{
          padding: '0 14px 14px',
          animation: 'fadeUp .25s ease',
        }}>
          {/* Divider */}
          <div style={{
            height: 1,
            background: 'rgba(255,255,255,.06)',
            marginBottom: 12,
          }} />

          {/* Summary */}
          <p style={{
            margin: '0 0 10px',
            fontSize: 13.5, lineHeight: 1.7,
            color: 'rgba(242,238,255,.7)',
          }}>
            {incident.summary}
          </p>

          {/* Source + date + link */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: 8,
          }}>
            <span style={{
              fontSize: 11, color: 'rgba(255,255,255,.35)',
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              {incident.source} · {incident.date}
            </span>
            <a
              href={incident.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              style={{
                fontSize: 12, fontWeight: 600,
                color: '#F87171',
                textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', gap: 4,
                padding: '4px 10px',
                borderRadius: 6,
                background: 'rgba(248,113,113,.08)',
                border: '1px solid rgba(248,113,113,.15)',
                transition: 'background .15s',
              }}
            >
              Read article ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
