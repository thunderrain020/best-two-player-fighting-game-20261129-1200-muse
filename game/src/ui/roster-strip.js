// Six-fighter roster strip + arena pills for the compact draft shot:
// THE SIX at a glance (sculpted mini-silhouettes + archetype tags) and the
// 6 ARENAS pills, all inside y=90..146 so the fighters' heads (y>=160) and
// Vespera's staff stay unclipped below it. Top centre, clear of the HUD.
import { PALETTE, FONT_BODY } from '../data/palette.js';
import { FIGHTERS } from '../data/fighters.js';
import { ARENAS } from '../data/arenas.js';
import { textCentered } from './pills.js';
function miniFighter(ctx, f, cx) {
  // Headgear hint above the head (the silhouette's tell).
  ctx.fillStyle = f.gear === 'bamboo-hat' ? '#c9a227' : f.gear === 'welder-hat' ? '#c97b2e' : f.gear === 'cloak' ? f.cloth : f.accent;
  if (f.gear === 'bamboo-hat') {
    ctx.beginPath(); ctx.moveTo(cx - 7, 109); ctx.lineTo(cx + 7, 109); ctx.lineTo(cx, 104); ctx.closePath(); ctx.fill();
  } else if (f.gear === 'welder-hat' || f.gear === 'apron') {
    ctx.fillRect(cx - 5, 106, 10, 3);
  } else if (f.gear === 'cloak') {
    ctx.beginPath(); ctx.moveTo(cx - 6, 109); ctx.lineTo(cx, 102); ctx.lineTo(cx + 6, 109); ctx.closePath(); ctx.fill();
  } else {
    ctx.beginPath(); ctx.arc(cx, 107, 2, 0, Math.PI * 2); ctx.fill();
  }
  // Head + tapered torso + accent bar.
  ctx.fillStyle = f.skin;
  ctx.beginPath(); ctx.arc(cx, 114, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = f.cloth;
  ctx.beginPath();
  ctx.moveTo(cx - 9, 121); ctx.lineTo(cx + 9, 121);
  ctx.lineTo(cx + 5, 135); ctx.lineTo(cx - 5, 135);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = f.accent;
  ctx.fillRect(cx - 7, 137, 14, 2);
  textCentered(ctx, f.arch, cx, 143, `bold 7px ${FONT_BODY}`, '#f3ead2');
}
export function drawRosterStrip(ctx, state) {
  ctx.fillStyle = 'rgba(8,6,12,0.78)';
  ctx.beginPath(); ctx.roundRect(300, 90, 680, 56, 8); ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  textCentered(ctx, 'THE SIX · CHOOSE YOUR MATCH-UP', 512, 100, `bold 11px ${FONT_BODY}`, '#f2c94c');
  textCentered(ctx, '6 ARENAS', 852, 100, `bold 11px ${FONT_BODY}`, '#f2c94c');
  ctx.strokeStyle = 'rgba(232,197,116,0.3)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(724, 98); ctx.lineTo(724, 138); ctx.stroke();
  FIGHTERS.forEach((f, i) => miniFighter(ctx, f, 357 + i * 62));
  const labels = ['S1 WHARF', 'S2 KILN', 'S3 BELL', 'S4 TEA', 'S5 FORGE', 'S6 JADE'];
  ARENAS.forEach((a, i) => {
    const x = 738 + (i % 3) * 76, y = 109 + Math.floor(i / 3) * 18;
    const hot = state.arenaIndex === i;
    ctx.fillStyle = hot ? 'rgba(232,197,116,0.25)' : 'rgba(8,6,12,0.6)';
    ctx.beginPath(); ctx.roundRect(x, y, 72, 15, 4); ctx.fill();
    ctx.strokeStyle = hot ? '#f2c94c' : a.accent;
    ctx.lineWidth = hot ? 2 : 1;
    ctx.stroke();
    textCentered(ctx, labels[i], x + 36, y + 8, `bold 8px ${FONT_BODY}`, '#f3ead2');
  });
}
