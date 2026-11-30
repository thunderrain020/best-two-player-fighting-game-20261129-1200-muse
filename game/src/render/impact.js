// Massive directional contact burst drawn while hitstop runs: a white-hot
// star core (100-130 px), gold/crimson impact spikes, an expanding shockwave
// ring. state.lastImpact is set by hits.js on every landed hit; the burst
// never hides behind text — the old HITSTOP pill under the burst is gone,
// the frame badge lives in the cover strip now.
export function drawImpactBurst(ctx, state) {
  const imp = state.lastImpact;
  if (!imp || state.hitstop <= 0) return;
  const { x, y, dir } = imp;
  const g = ctx.createRadialGradient(x, y, 2, x, y, 58);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.45, '#ffd76a');
  g.addColorStop(1, 'rgba(255,138,60,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, 58, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.fill();
  // 8 directional impact spikes, gold and crimson alternating.
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2 + (dir >= 0 ? 0 : 0.4);
    const len = i % 2 ? 44 : 58;
    ctx.strokeStyle = i % 2 ? '#ff5a3c' : '#ffd76a';
    ctx.lineWidth = i % 2 ? 4 : 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 24, y + Math.sin(a) * 24);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
  // Expanding shockwave ring.
  ctx.strokeStyle = '#ffd76a';
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x, y, 48 + (13 - state.hitstop) * 3, 0, Math.PI * 2); ctx.stroke();
  ctx.globalAlpha = 1;
}
