import { formatDateLong, formatDateShort, tomorrowDate } from './dates.js';

const W = 1080;
const H = 1350;
const DPR = 2; // retina

/**
 * Render the mission report as a PNG image blob.
 * Terminal aesthetic: dark bg, green phosphor text, scanlines.
 */
export async function generateReportImage({ agentName, streak, answers, score, total, level }) {
  const canvas = document.createElement('canvas');
  canvas.width = W * DPR;
  canvas.height = H * DPR;
  const ctx = canvas.getContext('2d');
  ctx.scale(DPR, DPR);

  // --- Background ---
  ctx.fillStyle = '#08090A';
  roundRect(ctx, 0, 0, W, H, 0);
  ctx.fill();

  // Scanlines
  ctx.fillStyle = 'rgba(0,0,0,.06)';
  for (let y = 0; y < H; y += 4) {
    ctx.fillRect(0, y, W, 2);
  }

  // Subtle vignette
  const vg = ctx.createRadialGradient(W / 2, H / 2, W * 0.2, W / 2, H / 2, W * 0.8);
  vg.addColorStop(0, 'transparent');
  vg.addColorStop(1, 'rgba(0,0,0,.35)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  // Watermark
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.rotate(-25 * Math.PI / 180);
  ctx.font = '900 120px sans-serif';
  ctx.fillStyle = 'rgba(74,222,128,.03)';
  ctx.textAlign = 'center';
  ctx.letterSpacing = '8px';
  ctx.fillText('CLASSIFIED', 0, 0);
  ctx.restore();

  // --- Content ---
  const mono = "'JetBrains Mono', 'Courier New', monospace";
  const sans = "'Plus Jakarta Sans', sans-serif";
  let y = 60;
  const lx = 72; // left margin
  const rx = W - 72; // right margin

  // Header bars
  ctx.fillStyle = '#166534';
  ctx.font = `400 18px ${mono}`;
  ctx.textAlign = 'center';
  ctx.fillText('▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓', W / 2, y);
  y += 36;

  // Brand
  ctx.font = `700 28px ${sans}`;
  ctx.fillStyle = '#D4FF1A';
  ctx.textAlign = 'center';
  const brandText = 'AI';
  const brandWidth = ctx.measureText(brandText).width;
  const llucText = 'LLUCINATION';
  ctx.font = `700 28px ${sans}`;
  const llucWidth = ctx.measureText(llucText).width;
  const totalBrand = brandWidth + llucWidth + ctx.measureText(' · CLASSIFIED').width;
  const brandStart = (W - totalBrand) / 2;

  // Just center the whole thing
  ctx.textAlign = 'center';
  ctx.font = `700 28px ${sans}`;
  ctx.fillStyle = '#D4FF1A';
  // Measure parts
  const part1 = 'AI';
  const part2 = 'LLUCINATION';
  const part3 = ' · CLASSIFIED';
  const w1 = ctx.measureText(part1).width;
  const w2 = ctx.measureText(part2).width;
  ctx.fillStyle = '#4ADE80';
  const w3 = ctx.measureText(part3).width;
  const fullW = w1 + w2 + w3;
  let bx = (W - fullW) / 2;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#D4FF1A';
  ctx.fillText(part1, bx, y);
  bx += w1;
  ctx.fillStyle = '#4ADE80';
  ctx.fillText(part2, bx, y);
  bx += w2;
  ctx.fillStyle = '#166534';
  ctx.fillText(part3, bx, y);
  y += 32;

  // Mission report number
  const missionNum = String(Math.floor(Math.random() * 900) + 100);
  ctx.textAlign = 'center';
  ctx.font = `400 18px ${mono}`;
  ctx.fillStyle = '#166534';
  ctx.fillText(`MISSION REPORT #${missionNum}`, W / 2, y);
  y += 28;

  ctx.fillText('▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓', W / 2, y);
  y += 52;

  // Agent info
  ctx.textAlign = 'left';
  ctx.font = `400 22px ${mono}`;
  ctx.fillStyle = '#166534';
  ctx.fillText('AGENT  ', lx, y);
  ctx.fillStyle = '#4ADE80';
  ctx.font = `700 22px ${mono}`;
  ctx.fillText(agentName, lx + ctx.measureText('AGENT  ').width + 10, y);
  y += 36;

  ctx.font = `400 22px ${mono}`;
  ctx.fillStyle = '#166534';
  ctx.fillText('DATE   ', lx, y);
  ctx.fillStyle = '#4ADE80';
  ctx.fillText(formatDateLong(new Date()), lx + ctx.measureText('DATE   ').width + 10, y);
  y += 36;

  ctx.fillStyle = '#FCD34D';
  ctx.fillText(`STREAK  🔥 ${streak} consecutive mission${streak > 1 ? 's' : ''}`, lx, y);
  y += 52;

  // Separator
  ctx.fillStyle = '#166534';
  ctx.font = `400 18px ${mono}`;
  ctx.fillText('─── TARGETS PROCESSED ──────────────────', lx, y);
  y += 40;

  // Targets
  const neutralized = answers.filter(a => a.detectOk && a.fixOk).length;
  for (const a of answers) {
    const ok = a.detectOk && a.fixOk;
    const partial = (a.detectOk || a.fixOk) && !ok;
    ctx.fillStyle = ok ? '#4ADE80' : partial ? '#FCD34D' : '#F87171';
    ctx.font = `400 22px ${mono}`;
    ctx.textAlign = 'left';
    ctx.fillText(`${a.num}. ${a.categoryLabel}`, lx, y);
    ctx.textAlign = 'right';
    ctx.font = `700 22px ${mono}`;
    ctx.fillText(ok ? 'NEUTRALIZED ✓' : partial ? 'PARTIAL  ~' : 'MISSED   ✗', rx, y);
    y += 38;
  }

  y += 8;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#166534';
  ctx.font = `400 18px ${mono}`;
  ctx.fillText('──────────────────────────────────────────', lx, y);
  y += 44;

  // Score
  const pts = score.detect + score.fix;
  const maxPts = total * 2;
  const pct = Math.round((pts / maxPts) * 100);

  ctx.font = `400 22px ${mono}`;
  ctx.fillStyle = '#166534';
  ctx.fillText('RESULT    ', lx, y);
  ctx.fillStyle = '#4ADE80';
  ctx.font = `700 22px ${mono}`;
  ctx.fillText(`${neutralized}/${total} neutralized`, lx + 155, y);
  y += 36;

  ctx.font = `400 22px ${mono}`;
  ctx.fillStyle = '#166534';
  ctx.fillText('SCORE     ', lx, y);
  ctx.fillStyle = '#4ADE80';
  ctx.fillText(`${pts}/${maxPts} pts · ${pct}%`, lx + 155, y);
  y += 36;

  // Progress bar
  const barX = lx + 155;
  const barW = 300;
  const barH = 14;
  ctx.fillStyle = '#166534';
  roundRect(ctx, barX, y - 10, barW, barH, 4);
  ctx.fill();
  ctx.fillStyle = '#4ADE80';
  const fillW = Math.round((pct / 100) * barW);
  if (fillW > 0) {
    roundRect(ctx, barX, y - 10, fillW, barH, 4);
    ctx.fill();
  }
  y += 40;

  // Clearance badge
  y += 8;
  ctx.fillStyle = 'rgba(74,222,128,.08)';
  roundRect(ctx, lx, y, rx - lx, 72, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(74,222,128,.2)';
  ctx.lineWidth = 1.5;
  roundRect(ctx, lx, y, rx - lx, 72, 12);
  ctx.stroke();

  ctx.font = `400 15px ${mono}`;
  ctx.fillStyle = '#166534';
  ctx.textAlign = 'left';
  ctx.fillText('CLEARANCE GRANTED', lx + 18, y + 26);
  ctx.font = `700 24px ${mono}`;
  ctx.fillStyle = '#4ADE80';
  ctx.fillText(`${level.habilitation} — ${level.label.toUpperCase()} ${level.emoji}`, lx + 18, y + 56);
  y += 96;

  // Next mission box
  ctx.fillStyle = 'rgba(248,113,113,.06)';
  roundRect(ctx, lx, y, rx - lx, 80, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(248,113,113,.2)';
  ctx.lineWidth = 1.5;
  roundRect(ctx, lx, y, rx - lx, 80, 12);
  ctx.stroke();

  ctx.font = `400 14px ${mono}`;
  ctx.fillStyle = '#F87171';
  ctx.textAlign = 'left';
  ctx.fillText('▓ NEXT MISSION ▓', lx + 18, y + 24);
  ctx.font = `700 20px ${mono}`;
  ctx.fillStyle = '#FCA5A5';
  ctx.fillText(`${formatDateShort(tomorrowDate())} — in 24 hours`, lx + 18, y + 52);
  ctx.font = `400 16px ${mono}`;
  ctx.fillStyle = 'rgba(248,113,113,.5)';
  ctx.fillText('aillucination.com', lx + 18, y + 72);
  y += 104;

  // Bottom CTA
  y += 12;
  ctx.textAlign = 'center';
  ctx.font = `600 20px ${sans}`;
  ctx.fillStyle = 'rgba(196,181,253,.35)';
  ctx.fillText('Can you beat my score? → aillucination.com', W / 2, y);

  // Convert to blob
  return new Promise(resolve => {
    canvas.toBlob(blob => resolve(blob), 'image/png');
  });
}

/** Helper: draw a rounded rect path */
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Share the report image via Web Share API (mobile) or download (desktop).
 * Returns 'shared' | 'downloaded' | 'failed'
 */
export async function shareReportImage(blob) {
  const file = new File([blob], 'aillucination-report.png', { type: 'image/png' });

  // Try Web Share API with file (works on mobile Safari, Chrome, etc.)
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        files: [file],
        title: 'Aillucination — Mission Report',
        text: 'Can you beat my score? → aillucination.com',
      });
      return 'shared';
    } catch {
      // User cancelled — fall through to download
    }
  }

  // Fallback: download the image
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'aillucination-report.png';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return 'downloaded';
}
