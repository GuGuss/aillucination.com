import P from '../../utils/palette';

export default function Glitch({ size = 72, wobble = false }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.15)}
      viewBox="0 0 100 115"
      fill="none"
      style={wobble ? { animation: 'ghostFloat 3.8s ease-in-out infinite' } : {}}
    >
      {/* Ghost body */}
      <path
        d="M12,66 C12,14 88,14 88,66 L88,80 Q82,94 76,80 Q70,67 64,80 Q58,93 50,80 Q42,67 36,80 Q30,93 24,80 Q18,67 12,80 Z"
        fill={P.signal}
      />
      {/* Highlight */}
      <ellipse cx="35" cy="36" rx="16" ry="10" fill="rgba(255,255,255,.13)" />
      {/* Left eye — fixed */}
      <circle cx="34" cy="56" r="13" fill={P.white} />
      <circle cx="36" cy="58" r="7" fill={P.void} />
      <circle cx="38.5" cy="55" r="2.5" fill={P.white} />
      {/* Right eye — sclera fixed, pupil wanders */}
      <circle cx="66" cy="56" r="13" fill={P.white} />
      <g style={{
        animation: 'eyeWander 9s ease-in-out infinite',
        transformOrigin: '66px 56px',
        transformBox: 'fill-box',
      }}>
        <circle cx="66" cy="56" r="7" fill={P.void} />
        <circle cx="68.5" cy="53" r="2.5" fill={P.white} />
      </g>
    </svg>
  );
}
