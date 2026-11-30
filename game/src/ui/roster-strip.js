// Six-fighter roster strip for the compact draft shot: the full match-up
// at a glance (mini portraits in the select screen's language — cloth disc,
// skin head, accent bar) plus the one-line mix-up tip for this pairing.
// Top centre, clear of the HUD above and the fighters' heads below.
import { PALETTE, FONT_BODY } from '../data/palette.js';
import { FIGHTERS } from '../data/fighters.js';
import { textCentered } from './pills.js';
export function drawRosterStrip(ctx, state) {
  ctx.fillStyle = 'rgba(8,6,12,0.78)';
  ctx.beginPath(); ctx.roundRect(400, 106, 480, 80, 8); ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  textCentered(ctx, 'THE SIX · CHOOSE YOUR MATCH-UP', 640, 119, `bold 12px ${FONT_BODY}`, '#f2c94c');
  FIGHTERS.forEach((f, i) => {
    const cx = 440 + i * 80;
    ctx.fillStyle = f.cloth;
    ctx.beginPath(); ctx.arc(cx, 141, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = f.skin;
    ctx.beginPath(); ctx.arc(cx, 138, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = f.accent;
    ctx.fillRect(cx - 8, 152, 16, 3);
    textCentered(ctx, f.name.toUpperCase(), cx, 163, `bold 8px ${FONT_BODY}`, '#f3ead2');
  });
  if (state.mixupTip) textCentered(ctx, `TIP: ${state.mixupTip}`, 640, 176, `11px ${FONT_BODY}`, '#7fe3ff');
}
