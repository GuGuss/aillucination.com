import { useState, useEffect } from 'react';
import Glitch from '../components/mascot/Glitch';
import Wordmark from '../components/ui/Wordmark';
import P from '../utils/palette';
import Footer from '../components/ui/Footer';

const PHRASES = [
  { text: 'hallucinates facts', color: '#7C3AED' },
  { text: 'fabricates sources', color: '#DC2626' },
  { text: 'generates broken code', color: '#0D9488' },
  { text: 'drifts from context', color: '#D97706' },
  { text: 'makes reasoning errors', color: '#2563EB' },
  { text: 'contradicts itself', color: '#DB2777' },
];

export default function HomeScreen({ onStart, streak }) {
  const [currentPhrase, setCurrentPhrase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhrase(i => (i + 1) % PHRASES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      minHeight: '100vh', background: P.void,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '32px 20px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Ambient glow */}
      <div style={{
        position: 'absolute', top: '28%', left: '50%',
        transform: 'translateX(-50%)',
        width: 480, height: 480, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(107,40,217,.18) 0%, transparent 68%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative', zIndex: 1,
        textAlign: 'center', width: '100%', maxWidth: 440,
      }}>
        <Glitch size={116} wobble />

        {/* Logo */}
        <div style={{ marginTop: 28, marginBottom: 28 }}>
          <Wordmark size={56} onDark />
        </div>

        {/* Tagline */}
        <div style={{ marginBottom: 16 }}>
          <p style={{
            color: P.white, fontSize: 19, fontWeight: 600,
            margin: '0 0 5px', lineHeight: 1.4, letterSpacing: '-.2px',
          }}>
            Spot mistakes. Fix them.
          </p>
          <p style={{
            color: P.lime, fontSize: 19, fontWeight: 700,
            margin: 0, lineHeight: 1.4, letterSpacing: '-.2px',
          }}>
            Become a prompt master.
          </p>
        </div>

        {/* Rotating category sentence — single line, fixed layout */}
        <div style={{ marginBottom: 40, display: 'flex', justifyContent: 'center', gap: 7 }}>
          <span style={{
            color: 'rgba(196,181,253,.7)', fontSize: 17, fontWeight: 500,
            lineHeight: 1.5, whiteSpace: 'nowrap',
          }}>
            Your AI assistant
          </span>
          <span style={{
            fontSize: 17, fontWeight: 700,
            lineHeight: 1.5, display: 'inline-block',
            minWidth: 210, textAlign: 'left',
          }}>
            <span
              key={currentPhrase}
              style={{
                color: PHRASES[currentPhrase].color,
                animation: 'fadeUp .4s ease',
                display: 'inline-block',
              }}
            >
              {PHRASES[currentPhrase].text}
            </span>
          </span>
        </div>

        {/* Streak badge */}
        {streak > 0 && (
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(252,211,77,.08)',
            border: '1px solid rgba(252,211,77,.2)',
            borderRadius: 20, padding: '6px 16px',
            marginBottom: 32,
            fontSize: 13, fontWeight: 600, color: '#FCD34D',
          }}>
            🔥 Current streak: {streak} day{streak > 1 ? 's' : ''}
          </div>
        )}

        {/* Social proof */}
        <p style={{
          fontSize: 12, color: 'rgba(196,181,253,.4)',
          margin: '0 0 14px', letterSpacing: '.3px',
          fontFamily: "'JetBrains Mono', monospace",
        }}>
          Free · No signup · 5 minutes
        </p>

        {/* CTA with breathing glow */}
        <button
          onClick={onStart}
          style={{
            width: '100%', padding: '18px 17px 15px', borderRadius: 14,
            border: 'none', background: P.lime, color: P.void,
            fontSize: 17, fontWeight: 800, cursor: 'pointer',
            fontFamily: 'inherit', letterSpacing: '-.3px',
            animation: 'ctaGlow 3s ease-in-out infinite',
          }}
        >
          Start the mission →
          <span style={{
            display: 'block', fontSize: 11, fontWeight: 500,
            opacity: 0.55, marginTop: 3, letterSpacing: 0,
          }}>
            5 daily targets to neutralize
          </span>
        </button>
      </div>

      <Footer />
    </div>
  );
}
