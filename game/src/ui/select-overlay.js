// Fighter + arena select: two 3x2 grids (P1 left, P2 right), an arena strip
// and a FIGHT button. Mouse-first; A/D moves the P1 cursor, arrows move P2.
import { FIELD } from '../core/config.js';
import { PALETTE, FONT_DISPLAY, FONT_BODY } from '../data/palette.js';
import { FIGHTERS } from '../data/fighters.js';
import { ARENAS } from '../data/arenas.js';
import { textCentered } from './pills.js';
export function drawSelect(ctx, state) {
  const buttons = [];
  ctx.fillStyle = 'rgba(8,6,12,0.62)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  textCentered(ctx, 'CHOOSE YOUR DUELISTS', 640, 64, `bold 34px ${FONT_DISPLAY}`, PALETTE.brass);
  for (let side = 0; side < 2; side += 1) {
    const x0 = side === 0 ? 120 : 700;
    const sel = side === 0 ? state.selP1 : state.selP2;
    textCentered(ctx, side === 0 ? 'P1 — WASD + F' : 'P2 — ARROWS + J', x0 + 220, 108, `bold 14px ${FONT_BODY}`, side === 0 ? '#e64848' : '#4f7df3');
    FIGHTERS.forEach((f, i) => {
      const x = x0 + (i % 3) * 150;
      const y = 130 + Math.floor(i / 3) * 150;
      const hot = sel === i;
      ctx.fillStyle = hot ? '#3a2f1a' : 'rgba(8,6,12,0.78)';
      ctx.beginPath(); ctx.roundRect(x, y, 140, 140, 10); ctx.fill();
      ctx.strokeStyle = hot ? PALETTE.gold : f.accent;
      ctx.lineWidth = hot ? 3 : 1.5;
      ctx.stroke();
      // Mini portrait: head + shoulders in fighter colours.
      ctx.fillStyle = f.cloth;
      ctx.beginPath(); ctx.arc(x + 70, y + 62, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = f.skin;
      ctx.beginPath(); ctx.arc(x + 70, y + 52, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = f.accent;
      ctx.fillRect(x + 54, y + 84, 32, 6);
      textCentered(ctx, f.name, x + 70, y + 112, `bold 13px ${FONT_BODY}`, '#f3ead2');
      textCentered(ctx, f.title, x + 70, y + 130, `11px ${FONT_BODY}`, PALETTE.muted);
      buttons.push({ x, y, w: 140, h: 140, action: `pick:${side}:${i}` });
    });
  }
  // Arena strip.
  textCentered(ctx, 'ARENA', 640, 452, `bold 14px ${FONT_BODY}`, PALETTE.muted);
  ARENAS.forEach((a, i) => {
    const x = 190 + i * 160;
    const hot = state.selArena === i;
    ctx.fillStyle = hot ? '#3a2f1a' : 'rgba(8,6,12,0.78)';
    ctx.beginPath(); ctx.roundRect(x, 468, 148, 54, 8); ctx.fill();
    ctx.strokeStyle = hot ? PALETTE.gold : a.accent;
    ctx.lineWidth = hot ? 3 : 1.5;
    ctx.stroke();
    textCentered(ctx, a.stage, x + 74, 486, `bold 12px ${FONT_BODY}`, a.accent);
    textCentered(ctx, a.name, x + 74, 506, `12px ${FONT_BODY}`, '#f3ead2');
    buttons.push({ x, y: 468, w: 148, h: 54, action: `arena:${i}` });
  });
  ctx.fillStyle = '#b3272e';
  ctx.beginPath(); ctx.roundRect(540, 560, 200, 56, 10); ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.stroke();
  textCentered(ctx, 'FIGHT!', 640, 589, `bold 26px ${FONT_DISPLAY}`, '#f3ead2');
  buttons.push({ x: 540, y: 560, w: 200, h: 56, action: 'fight' });
  return buttons;
}
