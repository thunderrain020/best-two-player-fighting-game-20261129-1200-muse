// Feats list: 18 achievements with unlocked checkmarks, from save data.
import { FIELD } from '../core/config.js';
import { PALETTE, FONT_DISPLAY, FONT_BODY } from '../data/palette.js';
import { FEATS } from '../data/feats.js';
import { textCentered } from './pills.js';
export function drawFeats(ctx, state) {
  const buttons = [];
  ctx.fillStyle = 'rgba(8,6,12,0.82)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  textCentered(ctx, 'FEATS OF THE RING', 640, 70, `bold 36px ${FONT_DISPLAY}`, PALETTE.brass);
  const done = new Set(state.featsUnlocked);
  FEATS.forEach((f, i) => {
    const x = 140 + (i % 3) * 340;
    const y = 110 + Math.floor(i / 3) * 84;
    const got = done.has(f.id);
    ctx.fillStyle = got ? '#3a2f1a' : 'rgba(8,6,12,0.72)';
    ctx.beginPath(); ctx.roundRect(x, y, 320, 70, 10); ctx.fill();
    ctx.strokeStyle = got ? PALETTE.gold : '#5a5245';
    ctx.lineWidth = got ? 2.5 : 1.5;
    ctx.stroke();
    ctx.fillStyle = got ? '#f2c94c' : '#5a5245';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(got ? '★' : '☆', x + 16, y + 35);
    ctx.fillStyle = got ? '#f3ead2' : '#9a8f7a';
    ctx.font = `bold 14px ${FONT_BODY}`;
    ctx.fillText(f.name, x + 48, y + 26);
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `12px ${FONT_BODY}`;
    ctx.fillText(f.desc, x + 48, y + 50);
  });
  textCentered(ctx, `${done.size} / ${FEATS.length} feats unlocked`, 640, 640, `14px ${FONT_BODY}`, '#f3ead2');
  ctx.fillStyle = '#b3272e';
  ctx.beginPath(); ctx.roundRect(560, 596, 160, 40, 8); ctx.fill();
  textCentered(ctx, 'CLOSE  [F]', 640, 617, `bold 14px ${FONT_BODY}`, '#f3ead2');
  buttons.push({ x: 560, y: 596, w: 160, h: 40, action: 'close-feats' });
  return buttons;
}
