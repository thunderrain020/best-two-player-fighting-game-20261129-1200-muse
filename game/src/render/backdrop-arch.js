// Grounded, high-contrast architecture per arena, drawn behind the fighting
// lane. The centre lane stays open except for low glows, so fighters pop.
import { FIELD } from '../core/config.js';
const GY = FIELD.groundY;
function arch(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.moveTo(x - w / 2, y);
  ctx.lineTo(x - w / 2, y - h + w / 2);
  ctx.arc(x, y - h + w / 2, w / 2, Math.PI, 0);
  ctx.lineTo(x + w / 2, y); ctx.closePath(); ctx.fill();
}
function gearShape(ctx, x, y, r, color, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = color;
  for (let i = 0; i < 8; i += 1) { ctx.rotate(Math.PI / 4); ctx.fillRect(-5, -r - 8, 10, 14); }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2a2f3a'; ctx.beginPath(); ctx.arc(0, 0, r * 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function ship(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(x - 70 * s, y); ctx.lineTo(x + 70 * s, y);
  ctx.lineTo(x + 50 * s, y + 22 * s); ctx.lineTo(x - 50 * s, y + 22 * s); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - 4 * s, y - 64 * s, 8 * s, 64 * s);
  ctx.beginPath(); ctx.moveTo(x + 4 * s, y - 60 * s); ctx.lineTo(x + 52 * s, y - 8 * s); ctx.lineTo(x + 4 * s, y - 8 * s); ctx.closePath(); ctx.fill();
}
function pillar(ctx, x, w, top, color) {
  ctx.fillStyle = color; ctx.fillRect(x - w / 2, top, w, GY - top);
  ctx.fillRect(x - w / 2 - 8, top - 8, w + 16, 10);
  ctx.fillRect(x - w / 2 - 8, GY - 10, w + 16, 10);
}
export function drawArchitecture(ctx, arena, t) {
  const id = arena.id;
  if (id === 'wharf') {
    ship(ctx, 220, 452, 1.1, 'rgba(12,10,22,0.75)');
    ship(ctx, 1080, 442, 0.85, 'rgba(12,10,22,0.65)');
    ctx.fillStyle = '#3a2a1a';
    for (const px of [90, 150, 1130, 1190]) ctx.fillRect(px - 7, 430, 14, GY - 430);
    ctx.fillRect(78, 448, 84, 10); ctx.fillRect(1118, 448, 84, 10);
  } else if (id === 'kiln') {
    ctx.fillStyle = '#5e3a26'; ctx.fillRect(0, 300, FIELD.width, GY - 300);
    ctx.fillStyle = '#6b452c';
    for (let y = 312; y < GY; y += 26) ctx.fillRect(0, y, FIELD.width, 3);
    const wg = ctx.createRadialGradient(640, 470, 20, 640, 470, 320);
    wg.addColorStop(0, 'rgba(255,150,60,0.5)'); wg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = wg; ctx.fillRect(320, 200, 640, 412);
    arch(ctx, 640, 560, 260, 260, '#3a2115');
    ctx.strokeStyle = '#7d5238'; ctx.lineWidth = 6; ctx.stroke();
    const g = ctx.createRadialGradient(640, 520, 6, 640, 520, 90);
    g.addColorStop(0, '#ffd76a'); g.addColorStop(0.5, '#ff7a3c'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(640, 520, 90, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1c0f08';
    ctx.beginPath(); ctx.arc(640, 540, 52, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#ff8a3c';
    ctx.beginPath(); ctx.arc(640, 540, 34, Math.PI, 0); ctx.fill();
  } else if (id === 'belltower') {
    arch(ctx, 640, 480, 300, 330, '#8a94b8');
    ctx.strokeStyle = '#2a2f3a'; ctx.lineWidth = 10; ctx.stroke();
    arch(ctx, 640, 480, 260, 300, '#d8e2f2');
    ctx.strokeStyle = '#2a2f3a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(640, 180); ctx.lineTo(640, 480); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(510, 330); ctx.lineTo(770, 330); ctx.stroke();
    gearShape(ctx, 200, 380, 62, '#a8873f', t * 0.15);
    gearShape(ctx, 1080, 380, 62, '#a8873f', -t * 0.12);
    gearShape(ctx, 290, 500, 40, '#8a6a3f', -t * 0.2);
    gearShape(ctx, 990, 500, 40, '#8a6a3f', t * 0.18);
    const px = 640 + Math.sin(t * 0.8) * 30;
    ctx.strokeStyle = '#a8873f'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(640, 120); ctx.lineTo(px, 300); ctx.stroke();
    ctx.fillStyle = '#e8c574'; ctx.beginPath(); ctx.arc(px, 300, 12, 0, Math.PI * 2); ctx.fill();
    pillar(ctx, 60, 34, 380, '#3a3f4a');
    pillar(ctx, 1220, 34, 380, '#3a3f4a');
  } else if (id === 'teacourt') {
    ctx.fillStyle = '#7a5a34'; ctx.fillRect(0, 96, FIELD.width, 14);
    ctx.fillStyle = '#8a6a3f'; ctx.fillRect(0, 110, FIELD.width, 6);
    ctx.fillStyle = '#5a3a28';
    for (const px of [70, 1210]) ctx.fillRect(px - 9, 110, 18, GY - 110);
    ctx.fillStyle = '#b3272e';
    for (const ax of [[180, 420], [860, 1100]]) {
      ctx.beginPath(); ctx.moveTo(ax[0], 150); ctx.lineTo(ax[1], 150);
      ctx.lineTo(ax[1] - 20, 182); ctx.lineTo(ax[0] + 20, 182); ctx.closePath(); ctx.fill();
    }
  } else if (id === 'forge') {
    pillar(ctx, 130, 44, 300, '#2e2a28');
    pillar(ctx, 1150, 44, 300, '#2e2a28');
    ctx.fillStyle = '#241a1a'; ctx.fillRect(0, 0, FIELD.width, 26);
    for (const cx of [300, 980]) {
      ctx.strokeStyle = '#8a8f9a'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx, 26); ctx.lineTo(cx + Math.sin(t + cx) * 4, 210); ctx.stroke();
      ctx.fillStyle = '#5a6a72'; ctx.beginPath(); ctx.arc(cx, 216, 12, 0, Math.PI * 2); ctx.fill();
    }
    const g = ctx.createLinearGradient(0, 540, 0, GY);
    g.addColorStop(0, 'rgba(255,138,60,0)'); g.addColorStop(1, '#ff7a3c');
    ctx.fillStyle = g; ctx.fillRect(280, 540, 720, GY - 540);
    ctx.fillStyle = '#ff8a3c'; ctx.fillRect(280, GY - 12, 720, 12);
  } else if (id === 'jaderoof') {
    for (let i = 0; i < 2; i += 1) {
      const y = 120 + i * 56, w = 560 - i * 130;
      ctx.fillStyle = i === 0 ? '#1e3a2e' : '#24463a';
      ctx.beginPath(); ctx.moveTo(640 - w / 2, y); ctx.lineTo(640 + w / 2, y);
      ctx.lineTo(640 + w / 2 - 40, y + 34); ctx.lineTo(640 - w / 2 + 40, y + 34); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#38b28b'; ctx.fillRect(640 - w / 2, y, w, 5);
    }
    ctx.fillStyle = 'rgba(20,16,32,0.5)';
    for (const bx of [180, 420, 860, 1100]) {
      ctx.beginPath(); ctx.ellipse(bx, 150 + (bx % 60), 90, 26, 0, 0, Math.PI * 2); ctx.fill();
    }
    for (const px of [120, 1160]) {
      ctx.fillStyle = '#3a2a1a'; ctx.fillRect(px - 4, 300, 8, GY - 300);
      ctx.fillStyle = '#38b28b';
      ctx.beginPath(); ctx.moveTo(px - 16, 300); ctx.lineTo(px + 16, 300);
      ctx.lineTo(px + 16, 392); ctx.lineTo(px, 380); ctx.lineTo(px - 16, 392); ctx.closePath(); ctx.fill();
    }
  }
}
