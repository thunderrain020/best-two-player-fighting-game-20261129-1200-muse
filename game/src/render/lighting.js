// Lighting: warm radial glows behind the fighters, a vignette that keeps the
// eye on the combat band, and ambient drift (embers, petals, ash) per arena.
import { FIELD } from '../core/config.js';
import { spawnParticle } from '../entities/particle.js';
export function drawLighting(ctx, state) {
  for (const f of [state.p1, state.p2]) {
    const g = ctx.createRadialGradient(f.x, FIELD.groundY - 90, 10, f.x, FIELD.groundY - 90, 190);
    g.addColorStop(0, f.def.accent);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = g;
    ctx.fillRect(f.x - 200, FIELD.groundY - 290, 400, 400);
  }
  ctx.globalAlpha = 1;
  // Vignette.
  const v = ctx.createRadialGradient(640, 360, 300, 640, 360, 760);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(8,6,12,0.42)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
}
export function spawnDrift(state) {
  const drift = state.arena.drift;
  if (state.frame % 12 !== 0) return;
  const colors = { embers: '#ff8a3c', petals: '#f2b8c6', ash: '#9a8f7a', gears: '#e8c574', steam: '#cfd8dc', sparks: '#ffd76a' };
  spawnParticle(state, {
    x: 40 + Math.random() * 1200,
    y: drift === 'petals' ? -10 : 700,
    vx: (Math.random() - 0.5) * 24,
    vy: drift === 'petals' ? 26 + Math.random() * 20 : -(20 + Math.random() * 40),
    life: 200, size: 2 + Math.random() * 3,
    color: colors[drift] || '#ff8a3c', kind: 'ember',
  });
}
