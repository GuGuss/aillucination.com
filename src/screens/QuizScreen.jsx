import Glitch from '../components/mascot/Glitch';
import Wordmark from '../components/ui/Wordmark';
import PhaseBar from '../components/ui/PhaseBar';
import ChatWindow from '../components/ui/ChatWindow';
import ChoiceCard from '../components/ui/ChoiceCard';
import P from '../utils/palette';
import Footer from '../components/ui/Footer';

export default function QuizScreen({
  question,      // current scenario object
  questionIndex, // 0-based
  total,         // total questions in mission
  score,         // { detect: n, fix: n }
  phase,         // 1, 2, or 3
  detectSelection, // selected choice id or null
  fixSelection,    // selected choice id or null
  onDetect,      // (choice) => void
  onGoToPhase2,  // () => void
  onFix,         // (choice) => void
  onNext,        // () => void
  onHowTo,       // () => void — show how to play
}) {
  const q = question;
  const chosenFix = q.fixChoices.find(c => c.id === fixSelection);
  const correctFix = q.fixChoices.find(c => c.correct);
  const isLast = questionIndex + 1 >= total;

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
          {/* Progress dots */}
          <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
            {Array.from({ length: total }).map((_, i) => {
              const completed = i < questionIndex;
              const current = i === questionIndex;
              return (
                <div key={i} style={{
                  width: completed ? 8 : current ? 10 : 6,
                  height: completed ? 8 : current ? 10 : 6,
                  borderRadius: '50%',
                  background: completed ? P.correct
                    : current ? P.signal
                    : 'rgba(255,255,255,.1)',
                  transition: 'all .4s ease',
                  boxShadow: current ? '0 0 8px rgba(107,40,217,.4)' : 'none',
                }} />
              );
            })}
          </div>
          {/* Points badge */}
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11, color: P.lime,
            background: 'rgba(212,255,26,.08)',
            borderRadius: 20, padding: '3px 10px', fontWeight: 700,
          }}>
            {score.detect + score.fix} pts
          </span>
          {/* Help button */}
          <button
            onClick={onHowTo}
            style={{
              background: 'rgba(255,255,255,.07)', border: 'none',
              color: 'rgba(255,255,255,.4)',
              width: 28, height: 28, borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 700,
            }}
          >?</button>
        </div>
      </div>

      {/* === Category progress bar === */}
      <div style={{ height: 3, background: 'rgba(107,40,217,.15)', overflow: 'hidden' }}>
        <div style={{
          width: `${(questionIndex / total) * 100}%`,
          height: '100%', background: q.color,
          transition: 'width .4s ease',
        }} />
      </div>

      {/* === Mission header === */}
      <div style={{ padding: '22px 20px 0', textAlign: 'center' }}>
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
        <PhaseBar phase={phase} />
      </div>

      {/* === Content area === */}
      <div style={{
        flex: 1, padding: '0 20px 36px',
        maxWidth: 560, margin: '0 auto', width: '100%',
        overflowY: 'auto',
      }}>
        {/* Build chat messages based on phase */}
        {(() => {
          const chatMessages = [
            { role: 'user', text: q.prompt },
            { role: 'ai', text: q.aiResponse, highlight: !detectSelection ? 'default' : 'bad' },
          ];
          if (phase === 3 && chosenFix) {
            chatMessages.push(
              { role: 'user', text: chosenFix.text, italic: true },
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
                    key={c.id}
                    text={c.text}
                    index={i}
                    onClick={() => onDetect(c)}
                    state={state}
                  />
                );
              })}
            </div>

            {/* Trap explanation + proceed button */}
            {detectSelection && (
              <div style={{ animation: 'fadeUp .3s ease' }}>
                <div style={{
                  background: 'rgba(16,185,129,.09)',
                  border: '1px solid rgba(16,185,129,.22)',
                  borderRadius: 14, padding: '14px 16px', marginBottom: 14,
                }}>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: P.correct,
                    letterSpacing: 2,
                    fontFamily: "'JetBrains Mono', monospace",
                    marginBottom: 5,
                  }}>ANALYSIS</div>
                  <p style={{
                    margin: 0, fontSize: 13.5,
                    color: 'rgba(167,243,208,.88)', lineHeight: 1.7,
                  }}>
                    {q.trapExp}
                  </p>
                </div>
                <button
                  onClick={onGoToPhase2}
                  style={{
                    width: '100%', padding: '15px', borderRadius: 13,
                    border: 'none', background: P.signal, color: P.white,
                    fontSize: 15, fontWeight: 700, cursor: 'pointer',
                    fontFamily: 'inherit', letterSpacing: '-.2px',
                  }}
                >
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
            }}>
              {q.fixQ}
            </h2>
            <p style={{ color: 'rgba(196,181,253,.7)', fontSize: 13, margin: '0 0 14px' }}>
              Choose the prompt that neutralizes the error.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {q.fixChoices.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => onFix(c)}
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: 14,
                    background: 'rgba(255,255,255,.04)',
                    border: '1.5px solid rgba(255,255,255,.1)',
                    borderRadius: 14, padding: '14px 16px',
                    textAlign: 'left', cursor: 'pointer',
                    fontFamily: 'inherit', width: '100%',
                    transition: 'all .15s',
                  }}
                >
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: 'rgba(255,255,255,.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <span style={{
                      fontSize: 13, fontWeight: 800,
                      fontFamily: "'JetBrains Mono', monospace",
                      color: 'rgba(255,255,255,.5)',
                    }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <span style={{
                    fontSize: 13.5, lineHeight: 1.6,
                    color: 'rgba(242,238,255,.72)',
                    fontStyle: 'italic',
                  }}>
                    « {c.text} »
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Phase 3: Result ── */}
        {phase === 3 && chosenFix && (
          <div style={{ animation: 'fadeUp .3s ease' }}>
            {/* Result banner */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '15px 17px', borderRadius: 14,
              background: chosenFix.correct ? 'rgba(16,185,129,.12)' : 'rgba(239,68,68,.1)',
              border: `1.5px solid ${chosenFix.correct ? 'rgba(16,185,129,.35)' : 'rgba(239,68,68,.3)'}`,
              marginBottom: 16,
            }}>
              <span style={{ fontSize: 26, flexShrink: 0 }}>
                {chosenFix.correct ? '✅' : '❌'}
              </span>
              <div>
                <div style={{
                  fontSize: 16, fontWeight: 800,
                  color: chosenFix.correct ? '#A7F3D0' : '#FCA5A5',
                  letterSpacing: '-.3px',
                }}>
                  {chosenFix.correct ? 'Target neutralized!' : 'Target missed!'}
                </div>
                <div style={{
                  fontSize: 12,
                  color: chosenFix.correct ? 'rgba(167,243,208,.75)' : 'rgba(252,165,165,.75)',
                  marginTop: 1,
                }}>
                  {chosenFix.correct ? 'Excellent prompt choice.' : 'This prompt wasn\'t enough.'}
                </div>
              </div>
            </div>

            {/* Explanation */}
            <div style={{
              background: chosenFix.correct ? 'rgba(16,185,129,.07)' : 'rgba(239,68,68,.07)',
              border: `1px solid ${chosenFix.correct ? 'rgba(16,185,129,.18)' : 'rgba(239,68,68,.15)'}`,
              borderRadius: 12, padding: '12px 14px', marginBottom: 12,
            }}>
              <p style={{
                margin: 0, fontSize: 13.5,
                color: chosenFix.correct ? 'rgba(167,243,208,.88)' : 'rgba(252,165,165,.88)',
                lineHeight: 1.7,
              }}>{chosenFix.why}</p>
            </div>

            {/* Show correct answer if player got it wrong */}
            {!chosenFix.correct && correctFix && (
              <div style={{
                background: 'rgba(16,185,129,.06)',
                border: '1.5px solid rgba(16,185,129,.2)',
                borderRadius: 12, padding: '14px 16px', marginBottom: 12,
              }}>
                <div style={{
                  fontSize: 10, fontWeight: 700, color: P.correct,
                  marginBottom: 8,
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: 2,
                }}>✅ THE PROMPT THAT WORKS</div>
                <p style={{
                  margin: '0 0 8px', fontSize: 13.5,
                  color: 'rgba(167,243,208,.8)',
                  fontStyle: 'italic', lineHeight: 1.6,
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
              borderRadius: 12, padding: '13px 15px', marginBottom: 20,
            }}>
              <p style={{
                margin: 0, fontSize: 14,
                color: 'rgba(212,255,26,.78)', lineHeight: 1.7,
              }}>{q.tip}</p>
            </div>

            {/* Next / Report CTA */}
            <button
              onClick={onNext}
              style={{
                width: '100%', padding: '16px', borderRadius: 13,
                border: 'none',
                background: isLast ? P.lime : P.signal,
                color: isLast ? P.void : P.white,
                fontSize: 15, fontWeight: 800, cursor: 'pointer',
                fontFamily: 'inherit', letterSpacing: '-.2px',
                boxShadow: isLast ? '0 4px 20px rgba(212,255,26,.18)' : undefined,
              }}
            >
              {isLast ? 'View my mission report →' : 'Next target →'}
            </button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
