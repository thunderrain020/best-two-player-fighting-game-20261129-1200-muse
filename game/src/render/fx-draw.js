// Impact FX: multi-layered directional bursts (white-hot core, radiating
// spikes, shockwave ring, ember streaks), weapon motion-smear arcs, dust,
// guard arcs and floating callout text. All of it is drawn from live state.
import { FONT_DISPLAY } from '../data/palette.js';
import { FIELD } from '../core/config.js';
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
    } else if (p.kind === 'streak') {
      ctx.strokeStyle = p.color;
      ctx.globalAlpha = a;
      ctx.lineWidth = 3.5;
      const ang = Math.atan2(p.vy, p.vx);
      const len = 22 + (1 - a) * 26;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - Math.cos(ang) * len, p.y - Math.sin(ang) * len);
      ctx.stroke();
    } else if (p.kind === 'core') {
      const g = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.size * (1 + (1 - a) * 0.8));
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.45, p.color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = a;
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1 + (1 - a) * 0.8), 0, Math.PI * 2); ctx.fill();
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
    ctx.font = `bold ${c.size || (c.big ? 40 : 28)}px ${FONT_DISPLAY}`;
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
// Sweeping weapon motion-smear arc during a move's active frames.
export function drawWeaponArc(ctx, f) {
  if (!f.moveDef || f.state !== 'active') return;
  const cx = f.x;
  const cy = FIELD.groundY + f.y - 100;
  const r = (f.moveDef.reach || 80) + 26;
  const dir = f.facing;
  const prog = Math.min(1, f.moveT / Math.max(1, f.moveDef.active));
  const a0 = dir === 1 ? -0.9 + prog * 0.9 : Math.PI - 0.9 + prog * 0.9;
  const a1 = a0 + (dir === 1 ? 1.1 : -1.1);
  ctx.save();
  ctx.globalAlpha = 0.5 * (1 - prog * 0.4);
  ctx.strokeStyle = f.def.accent;
  ctx.lineWidth = 16;
  ctx.beginPath(); ctx.arc(cx, cy, r, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke();
  ctx.globalAlpha = 0.85;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy, r, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke();
  ctx.restore();
}
export function drawGuardArc(ctx, f) {
  if (f.state !== 'blockstun' && f.justGuardT <= 0) return;
  const x = f.x + f.facing * 34;
  const y = f.y + 612 - 84;
  const gold = f.justGuardT > 0;
  // Bright hexagonal GUARD BLOCKED shield flash around the guard point.
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    const px = Math.cos(a) * 56, py = Math.sin(a) * 56;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = gold ? 'rgba(255,215,106,0.22)' : 'rgba(127,227,255,0.2)';
  ctx.fill();
  ctx.strokeStyle = gold ? '#ffd76a' : '#7fe3ff';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    const px = Math.cos(a) * 40, py = Math.sin(a) * 40;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.strokeStyle = '#ffffff';
  ctx.globalAlpha = 0.7;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = gold ? '#ffd76a' : '#7fe3ff';
  ctx.globalAlpha = 0.9;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, 48, -Math.PI / 2.6, Math.PI / 2.6);
  ctx.stroke();
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(x, y, 48, -Math.PI / 2.6, Math.PI / 2.6);
  ctx.stroke();
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = '#7fe3ff';
  ctx.beginPath();
  ctx.arc(x, y, 48, -Math.PI / 2.6, Math.PI / 2.6);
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
