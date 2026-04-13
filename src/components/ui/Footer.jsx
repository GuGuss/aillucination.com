export default function Footer() {
  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      padding: '12px 20px',
      textAlign: 'center',
      fontSize: 11, color: 'rgba(196,181,253,.25)',
      fontFamily: "'JetBrains Mono', monospace",
      letterSpacing: '.3px',
      background: 'linear-gradient(transparent, rgba(9,8,15,.9) 40%)',
      pointerEvents: 'none',
      zIndex: 10,
    }}>
      <span style={{ pointerEvents: 'auto' }}>
        MIT License · Built with ❤️ by{' '}
        <a href="https://github.com/GuGuss" target="_blank" rel="noopener noreferrer"
          style={{ color: 'rgba(196,181,253,.4)', textDecoration: 'none' }}>
          GuGuss
        </a>
      </span>
    </div>
  );
}
