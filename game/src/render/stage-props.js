// Arena props, two layers: 0 behind, 1 foreground framing. Every prop is
// grounded: lanterns hang from wooden posts, banners from poles, kilns and
// shelves stand on the floor — nothing floats in mid-air. Big architecture
// (kiln wall, gears, chains, awnings) lives in backdrop-arch.js instead.
import { FIELD } from '../core/config.js';
const GY = FIELD.groundY;
function sway(t, phase) { return Math.sin(t * 0.9 + phase) * 5; }
function lantern(ctx, p, t, arena) {
  // Wooden post from the floor, lantern hung from its top arm.
  const x = p.x, top = GY - 150 * p.s;
  ctx.fillStyle = '#3a2a1a'; ctx.fillRect(x - 4 * p.s, top, 8 * p.s, GY - top);
  ctx.fillRect(x - 4 * p.s, top, 34 * p.s, 6 * p.s);
  const lx = x + 26 * p.s + sway(t, p.phase) * 0.4;
  const y = top + 26 * p.s;
  const s = p.s;
  ctx.strokeStyle = '#241d18'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + 26 * s, top + 6 * s); ctx.lineTo(lx, y - 14 * s); ctx.stroke();
  const g = ctx.createRadialGradient(lx, y, 4, lx, y, 42 * s);
  g.addColorStop(0, arena.glow); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.35; ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(lx, y, 44 * s, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  ctx.fillStyle = p.hue % 2 ? '#e64848' : '#f2c94c';
  ctx.beginPath(); ctx.ellipse(lx, y, 16 * s, 20 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6a3f';
  ctx.fillRect(lx - 8 * s, y - 24 * s, 16 * s, 5 * s);
  ctx.fillRect(lx - 8 * s, y + 19 * s, 16 * s, 5 * s);
}
function crate(ctx, p) {
  const x = p.x, y = p.y, s = p.s;
  ctx.fillStyle = '#6b4f33'; ctx.fillRect(x - 26 * s, y - 30 * s, 52 * s, 30 * s);
  ctx.strokeStyle = '#4a3626'; ctx.lineWidth = 3;
  ctx.strokeRect(x - 26 * s, y - 30 * s, 52 * s, 30 * s);
  ctx.beginPath(); ctx.moveTo(x - 26 * s, y - 30 * s); ctx.lineTo(x + 26 * s, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 26 * s, y - 30 * s); ctx.lineTo(x - 26 * s, y); ctx.stroke();
}
function banner(ctx, p, t, arena) {
  // Guild banner on a grounded pole, top at ~170px above the floor.
  const x = p.x + sway(t, p.phase) * 0.5, y = GY - 168 * p.s, s = p.s;
  ctx.fillStyle = '#3a2a1a'; ctx.fillRect(x - 3 * s, y, 6 * s, GY - y);
  ctx.fillStyle = p.hue % 2 ? '#b3272e' : arena.accent;
  ctx.beginPath(); ctx.moveTo(x - 14 * s, y); ctx.lineTo(x + 14 * s, y);
  ctx.lineTo(x + 14 * s, y + 86 * s); ctx.lineTo(x, y + 74 * s); ctx.lineTo(x - 14 * s, y + 86 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f3e2b8';
  ctx.beginPath(); ctx.arc(x, y + 34 * s, 8 * s, 0, Math.PI * 2); ctx.fill();
}
function shelf(ctx, p) {
  // Grounded ceramic shelf stand with amphorae.
  const x = p.x, y = p.y, s = p.s;
  ctx.fillStyle = '#4a3626';
  ctx.fillRect(x - 40 * s, y - 4 * s, 6 * s, 4 * s);
  ctx.fillRect(x + 34 * s, y - 4 * s, 6 * s, 4 * s);
  ctx.fillStyle = '#6b4f33'; ctx.fillRect(x - 46 * s, y - 58 * s, 92 * s, 8 * s);
  ctx.fillStyle = '#b3272e';
  ctx.beginPath(); ctx.ellipse(x - 24 * s, y - 72 * s, 10 * s, 13 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e7d5b';
  ctx.beginPath(); ctx.ellipse(x + 4 * s, y - 70 * s, 9 * s, 12 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8c574';
  ctx.beginPath(); ctx.ellipse(x + 28 * s, y - 72 * s, 10 * s, 13 * s, 0, 0, Math.PI * 2); ctx.fill();
}
function simple(ctx, p, color, w, h, yOff) {
  ctx.fillStyle = color;
  ctx.fillRect(p.x - (w * p.s) / 2, p.y - h * p.s + (yOff || 0), w * p.s, h * p.s);
}
export function drawProps(ctx, arena, props, t, layer) {
  for (const p of props) {
    if (p.layer !== layer) continue;
    switch (p.kind) {
      case 'lantern': lantern(ctx, p, t, arena); break;
      case 'crate': crate(ctx, p); break;
      case 'banner': banner(ctx, p, t, arena); break;
      case 'barrel': simple(ctx, p, '#7a5a34', 34, 44); break;
      case 'chimney':
        ctx.fillStyle = '#4a2f22'; ctx.fillRect(p.x - 13 * p.s, GY - 130 * p.s, 26 * p.s, 130 * p.s);
        ctx.fillStyle = '#5a3a28'; ctx.fillRect(p.x - 17 * p.s, GY - 138 * p.s, 34 * p.s, 10 * p.s);
        break;
      case 'shelf': shelf(ctx, p); break;
      case 'basin': {
        ctx.fillStyle = '#2c4f6b';
        ctx.beginPath(); ctx.ellipse(p.x, p.y, 52 * p.s, 12 * p.s, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e64848';
        ctx.beginPath(); ctx.ellipse(p.x - 12 * p.s, p.y - 2, 7 * p.s, 3 * p.s, 0.4, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'table': simple(ctx, p, '#5a3a28', 64, 10, -16); break;
      case 'barge': {
        ctx.fillStyle = 'rgba(10,8,16,0.7)';
        ctx.beginPath(); ctx.moveTo(p.x - 70 * p.s, p.y); ctx.lineTo(p.x + 70 * p.s, p.y);
        ctx.lineTo(p.x + 50 * p.s, p.y + 22 * p.s); ctx.lineTo(p.x - 50 * p.s, p.y + 22 * p.s);
        ctx.closePath(); ctx.fill();
        break;
      }
      case 'rope': {
        ctx.fillStyle = '#3a2a1a'; ctx.fillRect(p.x - 5 * p.s, p.y - 34 * p.s, 10 * p.s, 34 * p.s);
        ctx.strokeStyle = '#8a6a3f'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(p.x, p.y - 30 * p.s);
        ctx.quadraticCurveTo(p.x + sway(t, p.phase), p.y - 10 * p.s, p.x + 26 * p.s, p.y - 28 * p.s); ctx.stroke();
        break;
      }
      case 'pagoda': {
        ctx.fillStyle = '#1e3a2e';
        for (let i = 0; i < 3; i += 1) {
          const w = (90 - i * 22) * p.s;
          ctx.beginPath(); ctx.moveTo(p.x - w / 2, p.y - i * 34 * p.s);
          ctx.lineTo(p.x + w / 2, p.y - i * 34 * p.s); ctx.lineTo(p.x, p.y - (i * 34 + 22) * p.s);
          ctx.closePath(); ctx.fill();
        }
        break;
      }
      case 'anvil': {
        ctx.fillStyle = '#3a3f4a';
        ctx.fillRect(p.x - 30 * p.s, p.y - 26 * p.s, 60 * p.s, 12 * p.s);
        ctx.fillRect(p.x - 10 * p.s, p.y - 14 * p.s, 20 * p.s, 14 * p.s);
        break;
      }
      default: break;
    }
  }
}
