// One weapon per fighter, posed from the front-hand position the fighter
// draw computed (world coords) and scaled by s so weapons match the bigger
// bodies. Ink-outlined, so the weapon reads as part of the silhouette.
const INK = '#0d0a10';
function bar(ctx, x1, y1, x2, y2, w, color) {
  ctx.strokeStyle = INK; ctx.lineWidth = w + 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.strokeStyle = color; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function ball(ctx, x, y, r, fill) {
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x, y, r + 2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
export function drawWeapon(ctx, f, t, hx, hy, s) {
  const x = hx;
  const y = hy;
  const d = f.def;
  const sc = s || 1;
  const swing = ['startup', 'active'].includes(f.state) ? 1 : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(f.facing, 1);
  ctx.scale(sc, sc);
  switch (d.weapon) {
    case 'tonfa':
      ctx.rotate(swing ? -0.5 : 0.2);
      bar(ctx, -6, 0, 46, -9, 9, '#8a6a3f');
      bar(ctx, 6, 0, 6, 18, 7, '#6b4f33');
      ball(ctx, 46, -9, 6, '#e8c574');
      ctx.fillStyle = '#cfd8dc';
      ctx.beginPath(); ctx.arc(12, -12, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(24, -13, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(36, -12, 3, 0, Math.PI * 2); ctx.fill();
      // Steam vent puff.
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath(); ctx.arc(48, -22, 4, 0, Math.PI * 2); ctx.fill();
      break;
    case 'ribbon': {
      ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineCap = 'round';
      for (let i = 0; i < 2; i += 1) {
        ctx.beginPath(); ctx.moveTo(0, i * 7);
        ctx.quadraticCurveTo(28, -16 + i * 11 + Math.sin(t * 3 + i) * 7, 56 + i * 9, -4 + i * 13);
        ctx.stroke();
      }
      ctx.strokeStyle = d.cloth; ctx.lineWidth = 5;
      for (let i = 0; i < 2; i += 1) {
        ctx.beginPath(); ctx.moveTo(0, i * 7);
        ctx.quadraticCurveTo(28, -16 + i * 11 + Math.sin(t * 3 + i) * 7, 56 + i * 9, -4 + i * 13);
        ctx.stroke();
      }
      ball(ctx, 58, -2, 7, '#f2c94c');
      ball(ctx, 66, 11, 7, '#f2c94c');
      break;
    }
    case 'gauntlet':
      ctx.fillStyle = INK;
      ctx.beginPath(); ctx.roundRect(-6, -16, 38, 30, 8); ctx.fill();
      ctx.fillStyle = '#b3541e';
      ctx.beginPath(); ctx.roundRect(-3, -13, 32, 24, 6); ctx.fill();
      ctx.fillStyle = '#e8c574'; ctx.fillRect(26, -9, 8, 16);
      ctx.fillStyle = '#8a9aa2';
      for (let i = 0; i < 3; i += 1) ctx.fillRect(4 + i * 9, -13, 4, 24);
      break;
    case 'censer': {
      const sw = Math.sin(t * 2.2) * 9 + (swing ? 16 : 0);
      bar(ctx, 0, 0, 12 + sw, 28, 4, '#8a6a3f');
      ball(ctx, 14 + sw, 34, 14, '#c9a227');
      ctx.fillStyle = '#ff8a3c';
      ctx.beginPath(); ctx.arc(14 + sw, 34, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,138,60,0.35)';
      ctx.beginPath(); ctx.arc(14 + sw, 34, 21, 0, Math.PI * 2); ctx.fill();
      // Second floating censer on its own chain.
      bar(ctx, -4, -4, -14 - sw * 0.5, 18, 3, '#8a6a3f');
      ball(ctx, -16 - sw * 0.5, 24, 10, '#c9a227');
      ctx.fillStyle = '#ff8a3c';
      ctx.beginPath(); ctx.arc(-16 - sw * 0.5, 24, 4, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'bellpole':
      ctx.rotate(swing ? -0.9 : -0.35);
      bar(ctx, -18, 32, 40, -58, 7, '#8a6a3f');
      ctx.strokeStyle = INK; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(36, -52); ctx.lineTo(46, -66); ctx.stroke();
      ball(ctx, 48, -70, 15, '#c9a227');
      ctx.fillStyle = '#8a6a1f';
      ctx.beginPath(); ctx.arc(48, -70, 7, 0, Math.PI * 2); ctx.fill();
      break;
    case 'flail': {
      const sw = Math.sin(t * 3.1) * 11 + (swing ? 20 : 0);
      bar(ctx, 0, 0, 22 + sw, 20, 4, '#8a6a3f');
      ball(ctx, 30 + sw, 26, 15, '#ff8a3c');
      ball(ctx, 30 + sw, 26, 7, '#ffd76a');
      ctx.fillStyle = 'rgba(255,138,60,0.35)';
      ctx.beginPath(); ctx.arc(30 + sw, 26, 23, 0, Math.PI * 2); ctx.fill();
      break;
    }
    default: break;
  }
  ctx.restore();
}
