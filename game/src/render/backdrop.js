// Arena backdrop: sky gradient, a luminous horizon band behind the fighting
// lane (so dark-inked fighters and bright clothes pop), a big soft moon/sun,
// per-arena grounded architecture, and a textured floor with a centre glow.
// The combat band stays clean and desaturated so the fighters read instantly.
import { FIELD } from '../core/config.js';
import { drawArchitecture } from './backdrop-arch.js';
export function drawBackdrop(ctx, arena, t) {
  const g = ctx.createLinearGradient(0, 0, 0, FIELD.height);
  g.addColorStop(0, arena.sky[0]);
  g.addColorStop(0.55, arena.sky[1]);
  g.addColorStop(0.72, arena.horizon);
  g.addColorStop(1, arena.floor);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  // Luminous horizon band behind the fighting lane.
  const hb = ctx.createRadialGradient(640, 500, 20, 640, 500, 620);
  hb.addColorStop(0, arena.horizon);
  hb.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = hb;
  ctx.fillRect(0, 360, FIELD.width, 260);
  ctx.globalAlpha = 1;
  // Moon / sun glow.
  const mx = 1020, my = 110;
  const glow = ctx.createRadialGradient(mx, my, 8, mx, my, 190);
  glow.addColorStop(0, arena.glow);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = glow;
  ctx.fillRect(mx - 200, my - 200, 400, 400);
  ctx.globalAlpha = 1;
  ctx.fillStyle = arena.glow;
  ctx.beginPath();
  ctx.arc(mx, my, 34, 0, Math.PI * 2);
  ctx.fill();
  // Grounded per-arena architecture (walls, arches, ships, pillars).
  drawArchitecture(ctx, arena, t);
  // Floor: textured planks / flagstones with a centre radial glow.
  ctx.fillStyle = arena.floor;
  ctx.fillRect(0, FIELD.groundY, FIELD.width, FIELD.height - FIELD.groundY);
  ctx.fillStyle = arena.floorLine;
  ctx.fillRect(0, FIELD.groundY, FIELD.width, 4);
  const fg = ctx.createRadialGradient(640, FIELD.groundY + 40, 20, 640, FIELD.groundY + 40, 620);
  fg.addColorStop(0, arena.glow);
  fg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.2;
  ctx.fillStyle = fg;
  ctx.fillRect(0, FIELD.groundY, FIELD.width, FIELD.height - FIELD.groundY);
  ctx.globalAlpha = 1;
  // Floor seams + plank grain.
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  for (let x = 80; x < FIELD.width; x += 160) {
    ctx.beginPath();
    ctx.moveTo(x, FIELD.groundY + 6);
    ctx.lineTo(x - 24, FIELD.height);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, FIELD.groundY + 52);
  ctx.lineTo(FIELD.width, FIELD.groundY + 52);
  ctx.stroke();
}
