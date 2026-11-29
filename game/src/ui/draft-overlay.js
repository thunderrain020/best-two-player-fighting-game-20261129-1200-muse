// Pick-1-of-3 Relic Draft: three set-coloured cards over a translucent frame
// so the live arena and fighters stay visible behind it. Reroll costs 1.
import { FIELD } from '../core/config.js';
import { PALETTE, FONT_DISPLAY, FONT_BODY } from '../data/palette.js';
import { SET_BY_ID } from '../data/sets.js';
import { textCentered } from './pills.js';
export function drawDraft(ctx, state) {
  const buttons = [];
  ctx.fillStyle = 'rgba(8,6,12,0.55)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  textCentered(ctx, 'RELIC DRAFT', 640, 130, `bold 40px ${FONT_DISPLAY}`, PALETTE.brass);
  textCentered(ctx, 'Choose one talisman — the bout continues behind you', 640, 172, `15px ${FONT_BODY}`, '#f3ead2');
  const choices = state.draftChoices || state.draft.choices || [];
  choices.forEach((r, i) => {
    const x = 290 + i * 240;
    const y = 220;
    const set = SET_BY_ID[r.set];
    ctx.fillStyle = 'rgba(8,6,12,0.78)';
    ctx.beginPath(); ctx.roundRect(x, y, 220, 210, 12); ctx.fill();
    ctx.strokeStyle = set.color;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = set.color;
    ctx.beginPath(); ctx.roundRect(x + 12, y + 12, 196, 30, 6); ctx.fill();
    textCentered(ctx, set.name.toUpperCase(), x + 110, y + 28, `bold 12px ${FONT_BODY}`, '#241d18');
    textCentered(ctx, r.name, x + 110, y + 78, `bold 19px ${FONT_DISPLAY}`, '#f3ead2');
    textCentered(ctx, r.rarity, x + 110, y + 106, `bold 12px ${FONT_BODY}`, r.rarity === 'Mythic' ? '#f2c94c' : r.rarity === 'Rare' ? '#7fe3ff' : '#9a8f7a');
    // Wrap the description over two lines.
    const words = r.desc.split(' ');
    let line = '';
    let ly = 138;
    for (const w of words) {
      if ((line + ' ' + w).trim().length > 26) {
        textCentered(ctx, line.trim(), x + 110, y + ly, `13px ${FONT_BODY}`, '#f3ead2');
        ly += 20;
        line = w;
      } else line += ' ' + w;
    }
    textCentered(ctx, line.trim(), x + 110, y + ly, `13px ${FONT_BODY}`, '#f3ead2');
    textCentered(ctx, set.focus, x + 110, y + 190, `11px ${FONT_BODY}`, PALETTE.muted);
    buttons.push({ x, y, w: 220, h: 210, action: `draft:${i}` });
  });
  const rerolls = state.draft.rerolls || 0;
  ctx.fillStyle = rerolls >= 2 ? 'rgba(8,6,12,0.4)' : 'rgba(8,6,12,0.78)';
  ctx.beginPath(); ctx.roundRect(540, 470, 200, 44, 8); ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  textCentered(ctx, rerolls >= 2 ? 'NO REROLLS LEFT' : `REROLL (${2 - rerolls} LEFT)`, 640, 493, `bold 14px ${FONT_BODY}`, rerolls >= 2 ? PALETTE.muted : '#f3ead2');
  buttons.push({ x: 540, y: 470, w: 200, h: 44, action: 'reroll' });
  return buttons;
}
