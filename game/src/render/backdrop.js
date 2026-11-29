// Arena backdrop: sky gradient, a big soft moon/sun, distant silhouettes and
// the floor with a radial glow. The combat band stays clean and desaturated
// so the fighters read instantly.
import { FIELD } from '../core/config.js';
export function drawBackdrop(ctx, arena, t) {
  const g = ctx.createLinearGradient(0, 0, 0, FIELD.height);
  g.addColorStop(0, arena.sky[0]);
  g.addColorStop(0.62, arena.sky[1]);
  g.addColorStop(1, arena.floor);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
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
  // Distant skyline silhouettes.
  ctx.fillStyle = 'rgba(10,8,16,0.5)';
  for (let i = 0; i < 9; i += 1) {
    const x = i * 150 + ((i * 53) % 60);
    const h = 90 + ((i * 37) % 90);
    ctx.fillRect(x, 470 - h, 110, h);
  }
  // Floor: planks / flagstones with a centre radial glow.
  ctx.fillStyle = arena.floor;
  ctx.fillRect(0, FIELD.groundY, FIELD.width, FIELD.height - FIELD.groundY);
  ctx.fillStyle = arena.floorLine;
  ctx.fillRect(0, FIELD.groundY, FIELD.width, 4);
  const fg = ctx.createRadialGradient(640, FIELD.groundY + 40, 20, 640, FIELD.groundY + 40, 620);
  fg.addColorStop(0, arena.glow);
  fg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = fg;
  ctx.fillRect(0, FIELD.groundY, FIELD.width, FIELD.height - FIELD.groundY);
  ctx.globalAlpha = 1;
  // Floor seams.
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let x = 80; x < FIELD.width; x += 160) {
    ctx.beginPath();
    ctx.moveTo(x, FIELD.groundY + 6);
    ctx.lineTo(x - 24, FIELD.height);
    ctx.stroke();
  }
  void t;
}
