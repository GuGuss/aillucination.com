import P from '../../utils/palette';

export default function Wordmark({ size = 18, onDark = true }) {
  return (
    <span style={{
      fontWeight: 800,
      fontSize: size,
      letterSpacing: '-.7px',
      lineHeight: 1,
      userSelect: 'none',
    }}>
      <span style={{ color: P.lime }}>AI</span>
      <span style={{ color: onDark ? P.white : P.void }}>llucination</span>
    </span>
  );
}
