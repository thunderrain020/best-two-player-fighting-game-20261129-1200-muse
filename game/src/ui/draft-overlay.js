// Pick-1-of-3 Relic Draft. Compact layout (state.draftCompact) keeps the
// fighters 100% visible — panels at the sides, cards along the bottom.
import { FIELD } from '../core/config.js';
import { PALETTE, FONT_DISPLAY, FONT_BODY } from '../data/palette.js';
import { SET_BY_ID } from '../data/sets.js';
import { moveFor } from '../data/moves.js';
import { textCentered } from './pills.js';
import { drawRosterStrip } from './roster-strip.js';

function statBar(ctx, x, y, label, v) {
  ctx.fillStyle = '#9a8f7a';
  ctx.font = `bold 10px ${FONT_BODY}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x, y);
  ctx.fillStyle = 'rgba(8,6,12,0.8)';
  ctx.fillRect(x + 34, y - 4, 110, 8);
  ctx.fillStyle = '#e8c574';
  ctx.fillRect(x + 34, y - 4, 110 * (v / 10), 8);
}
function fighterPanel(ctx, x, y, f) {
  const d = f.def;
  ctx.fillStyle = 'rgba(8,6,12,0.78)';
  ctx.beginPath(); ctx.roundRect(x, y, 268, 204, 10); ctx.fill();
  ctx.strokeStyle = d.accent;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = d.accent;
  ctx.font = `bold 15px ${FONT_DISPLAY}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(d.name.toUpperCase(), x + 12, y + 20);
  ctx.fillStyle = '#f2c94c';
  ctx.font = `bold 11px ${FONT_BODY}`;
  ctx.fillText(d.arch || '', x + 12, y + 42);
  ctx.fillStyle = '#f3ead2';
  ctx.font = `11px ${FONT_BODY}`;
  ctx.fillText(d.title, x + 12, y + 60);
  const s = d.stats;
  statBar(ctx, x + 12, y + 84, 'HP', s.hp);
  statBar(ctx, x + 12, y + 102, 'SPD', s.spd);
  statBar(ctx, x + 12, y + 120, 'RCH', s.rch);
  statBar(ctx, x + 12, y + 138, 'PWR', s.pwr);
  // Signature moves + frame data. 11px proportional: the longest
  // line is 42 chars; it overflows 244px in mono.
  ctx.fillStyle = '#9a8f7a';
  ctx.font = `11px ${FONT_BODY}`;
  const moves = ['SP1', 'SP2', 'SP3'].map((id) => moveFor(d.id, id));
  moves.forEach((m, i) => {
    if (!m) return;
    ctx.fillText(`${m.name} · ${(m.reach / 96).toFixed(1)}m · S${m.startup} A${m.active} R${m.recovery} · ${-m.bstun}`, x + 12, y + 162 + i * 14);
  });
}
function drawCompactDraft(ctx, state) {
  const buttons = [];
  // Side panels moved to y=224 so the six roster cards (y=100..212)
  // do not overlap them; still beside the fighters, never over the lane.
  fighterPanel(ctx, 16, 224, state.p1);
  fighterPanel(ctx, 996, 224, state.p2);
  // Six-fighter roster strip (top centre) + the pick pill above the cards.
  drawRosterStrip(ctx, state);
  ctx.fillStyle = 'rgba(8,6,12,0.78)';
  ctx.beginPath(); ctx.roundRect(540, 534, 200, 24, 8); ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  textCentered(ctx, 'PICK 1 OF 3 · RELIC DRAFT', 640, 547, `bold 11px ${FONT_BODY}`, '#f2c94c');
  // Compact relic cards along the bottom margin, below the fighters' feet.
  const choices = state.draftChoices || state.draft.choices || [];
  choices.forEach((r, i) => {
    const x = 350 + i * 200;
    const y = 566;
    const set = SET_BY_ID[r.set];
    ctx.fillStyle = 'rgba(8,6,12,0.8)';
    ctx.beginPath(); ctx.roundRect(x, y, 180, 94, 10); ctx.fill();
    ctx.strokeStyle = set.color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = set.color;
    ctx.beginPath(); ctx.roundRect(x + 10, y + 8, 160, 22, 5); ctx.fill();
    textCentered(ctx, set.name.toUpperCase(), x + 90, y + 20, `bold 11px ${FONT_BODY}`, '#241d18');
    textCentered(ctx, r.name, x + 90, y + 48, `bold 16px ${FONT_DISPLAY}`, '#f3ead2');
    textCentered(ctx, r.rarity, x + 90, y + 68, `bold 11px ${FONT_BODY}`, r.rarity === 'Mythic' ? '#f2c94c' : r.rarity === 'Rare' ? '#7fe3ff' : '#9a8f7a');
    textCentered(ctx, set.focus, x + 90, y + 84, `10px ${FONT_BODY}`, PALETTE.muted);
    buttons.push({ x, y, w: 180, h: 94, action: `draft:${i}` });
  });
  return buttons;
}
export function drawDraft(ctx, state) {
  if (state.draftCompact) return drawCompactDraft(ctx, state);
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
