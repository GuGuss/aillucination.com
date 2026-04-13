import { useState, useEffect } from 'react';
import Glitch from '../components/mascot/Glitch';
import MissionReport from '../components/report/MissionReport';
import P from '../utils/palette';
import Footer from '../components/ui/Footer';

/** Hook: count from 0 to target over duration ms */
function useCountUp(target, duration = 1200, delay = 0) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const timeout = setTimeout(() => {
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(eased * target));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay);
    return () => clearTimeout(timeout);
  }, [target, duration, delay]);
  return value;
}

export default function ResultsScreen({
  pct,           // score percentage
  level,         // from getLevel()
  score,         // { detect: n, fix: n }
  answers,       // [{ num, category, categoryLabel, color, icon, detectOk, fixOk }]
  streak,
  agentName,
  onAgentNameChange,
  history,
  onRestart,
}) {
  const total = answers.length;

  // Animated counters
  const animPct = useCountUp(pct, 1400, 300);
  const animDetect = useCountUp(score.detect, 1000, 500);
  const animFix = useCountUp(score.fix, 1000, 700);

  return (
    <div style={{ minHeight: '100vh', background: P.void }}>
      {/* === Dark header === */}
      <div style={{
        padding: '40px 20px 36px', textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Glow */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 320, height: 320, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(107,40,217,.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <Glitch size={72} wobble />

          <div style={{
            fontSize: 10, letterSpacing: 3,
            color: 'rgba(196,181,253,.5)', marginTop: 12, marginBottom: 8,
            fontFamily: "'JetBrains Mono', monospace",
            animation: 'countUp .6s ease .1s both',
          }}>CLEARANCE GRANTED</div>

          <div style={{
            fontWeight: 800, fontSize: 30,
            color: level.color,
            letterSpacing: '-.5px',
            animation: 'levelReveal .8s ease .3s both',
            textShadow: `0 0 30px ${level.color}40`,
          }}>
            {level.label} {level.emoji}
          </div>

          <div style={{
            fontSize: 11, color: 'rgba(196,181,253,.35)',
            fontFamily: "'JetBrains Mono', monospace", marginTop: 3,
            animation: 'countUp .6s ease .5s both',
          }}>{level.habilitation}</div>

          {/* Streak */}
          {streak > 0 && (
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              background: 'rgba(252,211,77,.07)',
              border: '1px solid rgba(252,211,77,.15)',
              borderRadius: 20, padding: '4px 12px',
              marginTop: 12, fontSize: 12, fontWeight: 600, color: '#FCD34D',
            }}>
              🔥 {streak} day{streak > 1 ? 's' : ''}
            </div>
          )}

          {/* Score summary */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginTop: 24 }}>
            {[
              { v: `${animPct}%`, l: 'Score', delay: '.4s' },
              { v: `${animDetect}/${total}`, l: 'Detected', delay: '.55s' },
              { v: `${animFix}/${total}`, l: 'Fixed', delay: '.7s' },
            ].map(x => (
              <div key={x.l} style={{ animation: `countUp .6s ease ${x.delay} both` }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: P.white }}>{x.v}</div>
                <div style={{ fontSize: 11, color: 'rgba(196,181,253,.45)' }}>{x.l}</div>
              </div>
            ))}
          </div>

          {/* Score bar */}
          <div style={{
            height: 5, background: 'rgba(255,255,255,.07)',
            borderRadius: 3, overflow: 'hidden',
            maxWidth: 280, margin: '18px auto 0',
          }}>
            <div style={{
              width: `${animPct}%`, height: '100%',
              background: `linear-gradient(90deg, ${P.signal}, ${P.lime})`,
              borderRadius: 3, transition: 'width .3s ease',
            }} />
          </div>
        </div>
      </div>

      {/* === Light sheet === */}
      <div style={{
        background: P.ghost,
        borderRadius: '24px 24px 0 0',
        padding: '28px 20px 48px',
        maxWidth: 560, margin: '0 auto',
      }}>
        {/* Mission report title */}
        <div style={{
          fontSize: 13, fontWeight: 800, color: P.void,
          letterSpacing: 1.5, textTransform: 'uppercase',
          marginBottom: 6, textAlign: 'center',
          fontFamily: "'JetBrains Mono', monospace",
        }}>
          Mission Report
        </div>

        {/* Agent name input — inline below title */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 8, marginBottom: 16,
        }}>
          <span style={{
            fontSize: 11, color: '#9CA3AF',
            fontFamily: "'JetBrains Mono', monospace",
            letterSpacing: 1, flexShrink: 0,
          }}>AGENT</span>
          <input
            value={agentName}
            onChange={e => onAgentNameChange(e.target.value)}
            maxLength={24}
            placeholder="Your name or alias…"
            style={{
              border: '1.5px solid #E2E8F0',
              borderRadius: 8, padding: '7px 12px',
              fontSize: 13, maxWidth: 200,
              fontFamily: "'JetBrains Mono', monospace",
              color: P.void, background: '#F8FAFC',
              boxSizing: 'border-box',
            }}
          />
        </div>

        <MissionReport
          answers={answers}
          level={level}
          score={score}
          streak={streak}
          agentName={agentName || 'Agent X'}
          total={total}
        />



        {/* Consolidated stats — all missions */}
        {history && Object.keys(history).length > 0 && (
          <div style={{
            background: P.white, borderRadius: 16,
            padding: 20, marginTop: 20,
            boxShadow: '0 1px 3px rgba(0,0,0,.05)',
          }}>
            <div style={{
              fontSize: 10, letterSpacing: 2,
              fontFamily: "'JetBrains Mono', monospace",
              color: '#9CA3AF', marginBottom: 16,
            }}>OVERALL PERFORMANCE</div>

            {Object.entries(history)
              .sort(([,a], [,b]) => (b.detectOk + b.fixOk) / (b.total * 2) - (a.detectOk + a.fixOk) / (a.total * 2))
              .map(([cat, h]) => {
                const ok = h.detectOk + h.fixOk;
                const max = h.total * 2;
                const bp = max > 0 ? Math.round((ok / max) * 100) : 0;
                return (
                  <div key={cat} style={{ marginBottom: 12 }}>
                    <div style={{
                      display: 'flex', justifyContent: 'space-between',
                      alignItems: 'center', marginBottom: 5,
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                          width: 8, height: 8, borderRadius: '50%',
                          background: h.color, flexShrink: 0,
                        }} />
                        <span style={{ fontSize: 13, fontWeight: 600, color: P.void }}>
                          {h.label}
                        </span>
                      </div>
                      <span style={{
                        fontSize: 12, fontWeight: 700, color: h.color,
                        fontFamily: "'JetBrains Mono', monospace",
                      }}>
                        {ok}/{max}
                        <span style={{ color: '#9CA3AF', fontWeight: 400, marginLeft: 6 }}>
                          ({h.total} played)
                        </span>
                      </span>
                    </div>
                    <div style={{
                      height: 4, background: '#F3F4F6',
                      borderRadius: 2, overflow: 'hidden',
                    }}>
                      <div style={{
                        width: `${bp}%`, height: '100%',
                        background: h.color, borderRadius: 2,
                        transition: 'width .6s ease',
                      }} />
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
