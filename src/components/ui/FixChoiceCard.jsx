import { useState } from 'react';

export default function FixChoiceCard({ text, index, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'flex-start', gap: 14,
        background: hovered ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.04)',
        border: `1.5px solid ${hovered ? 'rgba(107,40,217,.3)' : 'rgba(255,255,255,.1)'}`,
        borderRadius: 14, padding: '14px 16px',
        textAlign: 'left', cursor: 'pointer',
        fontFamily: 'inherit', width: '100%',
        transition: 'all .2s ease',
        transform: hovered ? 'translateY(-1px)' : 'none',
        boxShadow: hovered ? '0 4px 16px rgba(107,40,217,.1)' : 'none',
      }}
    >
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: hovered ? 'rgba(107,40,217,.15)' : 'rgba(255,255,255,.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, transition: 'background .2s',
      }}>
        <span style={{
          fontSize: 13, fontWeight: 800,
          fontFamily: "'JetBrains Mono', monospace",
          color: hovered ? 'rgba(196,181,253,.8)' : 'rgba(255,255,255,.5)',
          transition: 'color .2s',
        }}>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <span style={{
        fontSize: 13.5, lineHeight: 1.6,
        color: hovered ? 'rgba(242,238,255,.9)' : 'rgba(242,238,255,.72)',
        fontStyle: 'italic', transition: 'color .2s',
      }}>
        « {text} »
      </span>
    </button>
  );
}
