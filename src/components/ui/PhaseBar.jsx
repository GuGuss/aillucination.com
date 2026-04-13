import P from '../../utils/palette';

const STEPS = [
  { n: 1, label: 'Detect', icon: '🔍' },
  { n: 2, label: 'Fix', icon: '🛠' },
  { n: 3, label: 'Result', icon: '📊' },
];

export default function PhaseBar({ phase }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      gap: 4, marginBottom: 20,
    }}>
      {STEPS.map((step, i) => {
        const done = phase > step.n;
        const active = phase === step.n;
        return (
          <div key={step.n} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 26, height: 26, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: done ? 12 : 10, fontWeight: 800,
                background: done ? P.correct : active ? P.signal : 'rgba(255,255,255,.08)',
                color: done || active ? P.white : 'rgba(255,255,255,.45)',
                transition: 'all .3s ease',
                boxShadow: active ? `0 0 12px rgba(107,40,217,.3)` : done ? '0 0 8px rgba(16,185,129,.2)' : 'none',
              }}>
                {done ? '✓' : step.n}
              </div>
              <span style={{
                fontSize: 12, fontWeight: 600,
                color: active ? P.white : done ? P.correct : 'rgba(255,255,255,.4)',
                transition: 'color .3s',
              }}>
                {step.label}
              </span>
            </div>
            {i < 2 && (
              <div style={{
                width: 24, height: 2, borderRadius: 1,
                background: phase > step.n
                  ? `linear-gradient(90deg, ${P.correct}, rgba(16,185,129,.3))`
                  : 'rgba(255,255,255,.08)',
                margin: '0 6px',
                transition: 'background .4s ease',
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
}
