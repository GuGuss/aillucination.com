import { useEffect, useState, useRef } from 'react';
import Glitch from '../components/mascot/Glitch';
import Wordmark from '../components/ui/Wordmark';
import PhaseBar from '../components/ui/PhaseBar';
import ChatWindow from '../components/ui/ChatWindow';
import ChoiceCard from '../components/ui/ChoiceCard';
import P from '../utils/palette';
import FixChoiceCard from '../components/ui/FixChoiceCard';
import Footer from '../components/ui/Footer';
import IncidentCard from '../components/ui/IncidentCard';
import incidents from '../data/category-incidents.json';

// Index incidents by category for fast lookup
const incidentsByCategory = {};
for (const item of incidents) {
  incidentsByCategory[item.category] = item.incident;
}

export default function QuizScreen({
  question, questionIndex, total, score, phase,
  detectSelection, fixSelection,
  onDetect, onGoToPhase2, onFix, onNext, onHowTo,
}) {
  const q = question;
  const chosenFix = q.fixChoices.find(c => c.id === fixSelection);
  const correctFix = q.fixChoices.find(c => c.correct);
  const isLast = questionIndex + 1 >= total;
  const isPhase3 = phase === 3 && chosenFix;

  // Animate score badge when points change
  const totalPts = score.detect + score.fix;
  const prevPts = useRef(totalPts);
  const [scorePop, setScorePop] = useState(false);
  useEffect(() => {
    if (totalPts > prevPts.current) {
      setScorePop(true);
      const t = setTimeout(() => setScorePop(false), 400);
      return () => clearTimeout(t);
    }
    prevPts.current = totalPts;
  }, [totalPts]);

  return (
    <div style={{ minHeight: '100vh', background: P.void, display: 'flex', flexDirection: 'column' }}>

      {/* === Nav bar === */}
      <div style={{
        padding: '13px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255,255,255,.05)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Glitch size={28} />
          <Wordmark size={15} onDark />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
            {Array.from({ length: total }).map((_, i) => {
              const completed = i < questionIndex;
              const current = i === questionIndex;
              return (
                <div key={i} style={{
                  width: completed ? 8 : current ? 10 : 6,
                  height: completed ? 8 : current ? 10 : 6,
                  borderRadius: '50%',
                  background: completed ? P.correct : current ? P.signal : 'rgba(255,255,255,.1)',
                  transition: 'all .4s ease',
                  boxShadow: current ? '0 0 8px rgba(107,40,217,.4)' : 'none',
                }} />
              );
            })}
          </div>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11, color: P.lime,
            background: scorePop ? 'rgba(212,255,26,.18)' : 'rgba(212,255,26,.08)',
            borderRadius: 20, padding: '3px 10px', fontWeight: 700,
            transition: 'background .3s',
            animation: scorePop ? 'scorePop .4s ease' : 'none',
          }}>
            {totalPts} pts
          </span>
          <button onClick={onHowTo} style={{
            background: 'rgba(255,255,255,.07)', border: 'none',
            color: 'rgba(255,255,255,.4)',
            width: 28, height: 28, borderRadius: '50%', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700,
          }}>?</button>
        </div>
      </div>

      {/* === Progress bar === */}
      <div style={{ height: 3, background: 'rgba(107,40,217,.15)', overflow: 'hidden' }}>
        <div style={{
          width: `${(questionIndex / total) * 100}%`,
          height: '100%', background: q.color, transition: 'width .4s ease',
        }} />
      </div>

      {/* === Mission header — becomes result hero in Phase 3 === */}
      <div style={{ padding: '22px 20px 0', textAlign: 'center' }}>
        {isPhase3 ? (
          /* Phase 3: Result hero */
          <div style={{ animation: 'fadeUp .35s ease' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              marginBottom: 6,
            }}>
              <span style={{ fontSize: 28 }}>{chosenFix.correct ? '✅' : '❌'}</span>
              <h1 style={{
                fontWeight: 800,
                fontSize: 'clamp(20px, 5vw, 28px)',
                color: chosenFix.correct ? '#A7F3D0' : '#FCA5A5',
                margin: 0, letterSpacing: '-.5px', lineHeight: 1.2,
              }}>
                {chosenFix.correct ? 'Target neutralized!' : 'Target missed!'}
              </h1>
            </div>
            <p style={{
              margin: '0 0 14px', fontSize: 13,
              color: chosenFix.correct ? 'rgba(167,243,208,.5)' : 'rgba(252,165,165,.5)',
            }}>
              {q.categoryLabel} — {chosenFix.correct ? 'Excellent prompt choice' : 'This prompt wasn\'t enough'}
            </p>
          </div>
        ) : (
          /* Phase 1 & 2: Normal mission header */
          <>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <div style={{ width: 1, height: 10, background: 'rgba(255,255,255,.12)' }} />
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 9, color: 'rgba(255,255,255,.45)', letterSpacing: 3,
              }}>
                MISSION · TARGET {q.num}/{String(total).padStart(2, '0')}
              </span>
              <div style={{ width: 1, height: 10, background: 'rgba(255,255,255,.12)' }} />
            </div>
            <h1 style={{
              fontWeight: 800, fontSize: 'clamp(19px, 5vw, 26px)',
              color: q.color, margin: '0 0 4px',
              letterSpacing: '-.5px', lineHeight: 1.2,
            }}>
              {q.categoryLabel}
            </h1>
            <p style={{ margin: '0 0 18px', fontSize: 13, color: 'rgba(196,181,253,.7)' }}>
              {q.catDesc}
            </p>
          </>
        )}
        <PhaseBar phase={phase} />
      </div>

      {/* === Content area === */}
      <div style={{
        flex: 1, padding: '0 20px 36px',
        maxWidth: 560, margin: '0 auto', width: '100%',
        overflowY: 'auto',
      }}>
        {/* Chat window */}
        {(() => {
          const chatMessages = [
            { role: 'user', text: q.prompt },
            { role: 'ai', text: q.aiResponse, highlight: !detectSelection ? 'default' : 'bad' },
          ];
          if (isPhase3) {
            chatMessages.push(
              { role: 'user', text: chosenFix.text, italic: true, animate: true },
              { role: 'ai', text: chosenFix.aiResponse, highlight: chosenFix.correct ? 'good' : 'bad', animate: true },
            );
          }
          return <ChatWindow messages={chatMessages} />;
        })()}

        {/* ── Phase 1: Detect ── */}
        {phase === 1 && (
          <div>
            <h2 style={{
              fontWeight: 800, fontSize: 17, color: P.white,
              margin: '0 0 14px', lineHeight: 1.35, letterSpacing: '-.3px',
            }}>
              {q.detectQ}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
              {q.detectChoices.map((c, i) => {
                let state = 'idle';
                if (detectSelection) {
                  if (c.correct) state = 'correct';
                  else if (detectSelection === c.id) state = 'wrong';
                  else state = 'dim';
                }
                return (
                  <ChoiceCard
                    key={c.id} text={c.text} index={i}
                    onClick={() => onDetect(c)} state={state}
                  />
                );
              })}
            </div>

            {detectSelection && (
              <div style={{ animation: 'fadeUp .3s ease' }}>
                <div style={{
                  background: 'rgba(16,185,129,.09)',
                  border: '1px solid rgba(16,185,129,.22)',
                  borderRadius: 14, padding: '14px 16px', marginBottom: 14,
                }}>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: P.correct,
                    letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace",
                    marginBottom: 5,
                  }}>ANALYSIS</div>
                  <p style={{
                    margin: 0, fontSize: 13.5,
                    color: 'rgba(167,243,208,.88)', lineHeight: 1.7,
                  }}>{q.trapExp}</p>
                </div>
                <button onClick={onGoToPhase2} style={{
                  width: '100%', padding: '15px', borderRadius: 13,
                  border: 'none', background: P.signal, color: P.white,
                  fontSize: 15, fontWeight: 700, cursor: 'pointer',
                  fontFamily: 'inherit', letterSpacing: '-.2px',
                }}>
                  Fix the prompt →
                </button>
              </div>
            )}
          </div>
        )}

        {/* ── Phase 2: Fix ── */}
        {phase === 2 && (
          <div>
            <h2 style={{
              fontWeight: 800, fontSize: 17, color: P.white,
              margin: '0 0 5px', letterSpacing: '-.3px',
            }}>{q.fixQ}</h2>
            <p style={{ color: 'rgba(196,181,253,.7)', fontSize: 13, margin: '0 0 14px' }}>
              Choose the prompt that neutralizes the error.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {q.fixChoices.map((c, i) => (
                <FixChoiceCard
                  key={c.id} text={c.text} index={i}
                  onClick={() => onFix(c)}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── Phase 3: Result (streamlined) ── */}
        {isPhase3 && (
          <div style={{ animation: 'fadeUp .3s ease' }}>

            {/* Explanation — inline text, no heavy box */}
            <p style={{
              margin: '0 0 16px', fontSize: 14, lineHeight: 1.75,
              color: 'rgba(242,238,255,.7)',
            }}>
              {chosenFix.why}
            </p>

            {/* Correct answer if player got it wrong */}
            {!chosenFix.correct && correctFix && (
              <div style={{
                background: 'rgba(16,185,129,.06)',
                border: '1.5px solid rgba(16,185,129,.2)',
                borderRadius: 12, padding: '14px 16px', marginBottom: 16,
              }}>
                <div style={{
                  fontSize: 10, fontWeight: 700, color: P.correct,
                  marginBottom: 8, fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: 2,
                }}>✅ THE PROMPT THAT WORKS</div>
                <p style={{
                  margin: '0 0 8px', fontSize: 13.5,
                  color: 'rgba(167,243,208,.8)', fontStyle: 'italic', lineHeight: 1.6,
                }}>« {correctFix.text} »</p>
                <p style={{
                  margin: 0, fontSize: 13,
                  color: 'rgba(167,243,208,.7)', lineHeight: 1.6,
                }}>{correctFix.why}</p>
              </div>
            )}

            {/* Tip */}
            <div style={{
              background: 'rgba(212,255,26,.06)',
              border: '1px solid rgba(212,255,26,.14)',
              borderRadius: 12, padding: '13px 15px', marginBottom: 12,
            }}>
              <p style={{
                margin: 0, fontSize: 14,
                color: 'rgba(212,255,26,.78)', lineHeight: 1.7,
              }}>{q.tip}</p>
            </div>

            {/* Real-world incident */}
            <IncidentCard incident={incidentsByCategory[q.category]} />

            {/* CTA */}
            <button onClick={onNext} style={{
              width: '100%', padding: '16px', borderRadius: 13,
              border: 'none', marginTop: 8,
              background: isLast ? P.lime : P.signal,
              color: isLast ? P.void : P.white,
              fontSize: 15, fontWeight: 800, cursor: 'pointer',
              fontFamily: 'inherit', letterSpacing: '-.2px',
              boxShadow: isLast ? '0 4px 20px rgba(212,255,26,.18)' : undefined,
            }}>
              {isLast ? 'View my mission report →' : 'Next target →'}
            </button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
