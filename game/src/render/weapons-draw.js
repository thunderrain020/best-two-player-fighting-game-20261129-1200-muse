// One weapon per fighter, posed from the front-hand position the fighter
// draw computed. Weapons swing with the attack and trail the fighter's arc.
import { FIELD } from '../core/config.js';
export function drawWeapon(ctx, f, t, hx, hy) {
  const gy = FIELD.groundY;
  const x = f.x + f.facing * hx;
  const y = gy + f.y + hy;
  const d = f.def;
  const swing = ['startup', 'active'].includes(f.state) ? 1 : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(f.facing, 1);
  ctx.strokeStyle = d.accent;
  ctx.fillStyle = d.accent;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  switch (d.weapon) {
    case 'tonfa':
      ctx.rotate(swing ? -0.5 : 0.2);
      ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(30, -6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(6, 14); ctx.stroke();
      break;
    case 'ribbon': {
      ctx.strokeStyle = d.cloth;
      ctx.lineWidth = 4;
      for (let i = 0; i < 2; i += 1) {
        ctx.beginPath(); ctx.moveTo(0, i * 6);
        ctx.quadraticCurveTo(26, -14 + i * 10 + Math.sin(t * 3 + i) * 6, 52 + i * 8, -4 + i * 12);
        ctx.stroke();
      }
      ctx.fillStyle = '#f2c94c';
      ctx.beginPath(); ctx.arc(54, -2, 5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'gauntlet':
      ctx.fillStyle = '#5a6a72';
      ctx.beginPath(); ctx.roundRect(-2, -12, 26, 22, 6); ctx.fill();
      ctx.fillStyle = '#e8c574';
      ctx.fillRect(20, -8, 6, 14);
      break;
    case 'censer': {
      const sw = Math.sin(t * 2.2) * 8 + (swing ? 14 : 0);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(10 + sw, 26); ctx.stroke();
      ctx.fillStyle = '#c9a227';
      ctx.beginPath(); ctx.arc(12 + sw, 32, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff8a3c';
      ctx.beginPath(); ctx.arc(12 + sw, 32, 4, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'bellpole':
      ctx.rotate(swing ? -0.9 : -0.35);
      ctx.beginPath(); ctx.moveTo(-14, 26); ctx.lineTo(30, -44); ctx.stroke();
      ctx.fillStyle = '#c9a227';
      ctx.beginPath(); ctx.arc(34, -48, 11, 0, Math.PI * 2); ctx.fill();
      break;
    case 'flail': {
      const sw = Math.sin(t * 3.1) * 10 + (swing ? 18 : 0);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(20 + sw, 18); ctx.stroke();
      ctx.fillStyle = '#ff8a3c';
      ctx.beginPath(); ctx.arc(26 + sw, 24, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd76a';
      ctx.beginPath(); ctx.arc(26 + sw, 24, 5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    default: break;
  }
  ctx.restore();
}
