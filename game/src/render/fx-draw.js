// Impact FX: hit sparks (star-bursts), dust, shockwave rings, guard arcs
// and floating callout text. All of it is drawn from live state.
import { FONT_DISPLAY } from '../data/palette.js';
export function drawParticles(ctx, state) {
  for (const p of state.particles) {
    const a = Math.max(0, p.life / p.maxLife);
    if (p.kind === 'spark') {
      ctx.strokeStyle = p.color;
      ctx.globalAlpha = a;
      ctx.lineWidth = 2.5;
      const len = 10 + (1 - a) * 8;
      const ang = Math.atan2(p.vy, p.vx);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - Math.cos(ang) * len, p.y - Math.sin(ang) * len);
      ctx.stroke();
    } else if (p.kind === 'ring') {
      ctx.strokeStyle = p.color;
      ctx.globalAlpha = a * 0.9;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.stroke();
    } else if (p.kind === 'dust') {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = a * 0.5;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1 + (1 - a)), 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = a;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}
export function drawCallouts(ctx, state) {
  for (const c of state.callouts) {
    const a = Math.min(1, c.life / 18);
    ctx.globalAlpha = a;
    ctx.font = `bold ${c.big ? 44 : 28}px ${FONT_DISPLAY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(8,6,12,0.85)';
    ctx.strokeText(c.text, c.x, c.y);
    ctx.fillStyle = c.color;
    ctx.fillText(c.text, c.x, c.y);
  }
  ctx.globalAlpha = 1;
}
export function drawGuardArc(ctx, f) {
  if (f.state !== 'blockstun' && f.justGuardT <= 0) return;
  const x = f.x + f.facing * 34;
  const y = f.y + 612 - 84;
  ctx.strokeStyle = f.justGuardT > 0 ? '#ffd76a' : '#7fe3ff';
  ctx.globalAlpha = 0.9;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, 44, -Math.PI / 2.6, Math.PI / 2.6);
  ctx.stroke();
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = '#7fe3ff';
  ctx.beginPath();
  ctx.arc(x, y, 44, -Math.PI / 2.6, Math.PI / 2.6);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
}
export function drawHitFlash(ctx, state) {
  if (state.hitstop <= 0) return;
  ctx.fillStyle = `rgba(255,240,200,${0.05 + state.hitstop * 0.008})`;
  ctx.fillRect(0, 0, 1280, 720);
}
export function drawProjectiles(ctx, state) {
  for (const p of state.projectiles) {
    const g = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, 22);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.4, p.color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(p.x, p.y, 22, 0, Math.PI * 2); ctx.fill();
  }
}
