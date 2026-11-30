// Dedicated Character & Arena Select: full-screen, opaque (no live fight
// behind it) — 6 portrait cards in a 2x3 grid, 6 arena pills, P1/P2
// full-body previews with per-move frame tables, and a 3-card feat draft
// row (shown when a draft is staged). Mouse-first; A/D moves the P1 cursor,
// arrows move P2. Clicking a card's left half picks it for P1, right half
// for P2 (flow.js handles pick:side:i).
import { FIELD } from '../core/config.js';
import { PALETTE, FONT_DISPLAY, FONT_BODY } from '../data/palette.js';
import { FIGHTERS } from '../data/fighters.js';
import { ARENAS } from '../data/arenas.js';
import { SET_BY_ID } from '../data/sets.js';
import { textCentered } from './pills.js';
import { previewPanel } from './select-preview.js';
import { drawBody } from '../render/fighter-body.js';

const ARENA_SHORT = ['Wharf', 'Kiln', 'Tower', 'Court', 'Forge', 'Roof'];
function miniFigure(ctx, def, cx, feetY, s, t) {
  const mock = { def, state: 'idle', onGround: true, walkPhase: 0, moveDef: null };
  ctx.save();
  ctx.translate(cx, feetY);
  ctx.scale(s, s);
  drawBody(ctx, mock, t, { x: 14, y: -84 });
  ctx.restore();
}
function draftRow(ctx, state) {
  const choices = state.draftChoices || [];
  choices.forEach((r, i) => {
    const x = 350 + i * 200, y = 560;
    const set = SET_BY_ID[r.set];
    ctx.fillStyle = 'rgba(8,6,12,0.8)';
    ctx.beginPath(); ctx.roundRect(x, y, 180, 115, 10); ctx.fill();
    ctx.strokeStyle = set.color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = set.color;
    ctx.beginPath(); ctx.roundRect(x + 10, y + 8, 160, 20, 5); ctx.fill();
    textCentered(ctx, set.name.toUpperCase(), x + 90, y + 19, `bold 11px ${FONT_BODY}`, '#241d18');
    textCentered(ctx, r.name, x + 90, y + 48, `bold 16px ${FONT_DISPLAY}`, '#f3ead2');
    textCentered(ctx, r.rarity, x + 90, y + 70, `bold 11px ${FONT_BODY}`, r.rarity === 'Mythic' ? '#f2c94c' : r.rarity === 'Rare' ? '#7fe3ff' : '#9a8f7a');
    textCentered(ctx, set.focus, x + 90, y + 92, `10px ${FONT_BODY}`, PALETTE.muted);
  });
  return choices.map((r, i) => ({ x: 350 + i * 200, y: 560, w: 180, h: 115, action: `draft:${i}` }));
}
export function drawSelect(ctx, state) {
  const buttons = [];
  const t = state.frame / 60;
  // Opaque ground: no live fight behind the select.
  const g = ctx.createLinearGradient(0, 0, 0, FIELD.height);
  g.addColorStop(0, '#171224');
  g.addColorStop(1, '#0d0a10');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  textCentered(ctx, 'CHOOSE YOUR DUELISTS', 640, 64, `bold 34px ${FONT_DISPLAY}`, PALETTE.brass);
  // 6 portrait cards, 2x3 grid, y=96..340, w=130px.
  FIGHTERS.forEach((f, i) => {
    const x = 433 + (i % 3) * 142;
    const y = 96 + Math.floor(i / 3) * 128;
    const p1 = state.selP1 === i, p2 = state.selP2 === i;
    ctx.fillStyle = (p1 || p2) ? '#3a2f1a' : 'rgba(8,6,12,0.78)';
    ctx.beginPath(); ctx.roundRect(x, y, 130, 116, 10); ctx.fill();
    ctx.strokeStyle = (p1 && p2) ? PALETTE.gold : p1 ? '#e64848' : p2 ? '#4f7df3' : f.accent;
    ctx.lineWidth = (p1 || p2) ? 3 : 1.5;
    ctx.stroke();
    miniFigure(ctx, f, x + 65, y + 86, 0.55, t);
    if (p1) { ctx.fillStyle = '#e64848'; ctx.font = `bold 10px ${FONT_BODY}`; ctx.textAlign = 'left'; ctx.fillText('P1', x + 6, y + 12); }
    if (p2) { ctx.fillStyle = '#4f7df3'; ctx.font = `bold 10px ${FONT_BODY}`; ctx.textAlign = 'right'; ctx.fillText('P2', x + 124, y + 12); }
    textCentered(ctx, f.name, x + 65, y + 97, `bold 12px ${FONT_BODY}`, '#f3ead2');
    textCentered(ctx, f.arch || '', x + 65, y + 109, `10px ${FONT_BODY}`, PALETTE.muted);
    buttons.push({ x, y, w: 65, h: 116, action: `pick:0:${i}` });
    buttons.push({ x: x + 65, y, w: 65, h: 116, action: `pick:1:${i}` });
  });
  // 6 arena pills, y=352, centred in the gap between the preview panels.
  ARENAS.forEach((a, i) => {
    const x = 362 + i * 94;
    const hot = state.selArena === i;
    ctx.fillStyle = hot ? '#3a2f1a' : 'rgba(8,6,12,0.78)';
    ctx.beginPath(); ctx.roundRect(x, 352, 86, 30, 8); ctx.fill();
    ctx.strokeStyle = hot ? PALETTE.gold : a.accent;
    ctx.lineWidth = hot ? 3 : 1.5;
    ctx.stroke();
    textCentered(ctx, `${a.stage} ${ARENA_SHORT[i]}`, x + 43, 368, `bold 10px ${FONT_BODY}`, '#f3ead2');
    buttons.push({ x, y: 352, w: 86, h: 30, action: `arena:${i}` });
  });
  // P1/P2 full-body previews with per-move frame tables.
  previewPanel(ctx, state, 0);
  previewPanel(ctx, state, 1);
  // 3-card feat draft at y=560..675 when staged, else the FIGHT button.
  if (state.showDraft && (state.draftChoices || []).length) {
    textCentered(ctx, 'PICK 1 OF 3 · FEAT DRAFT', 640, 548, `bold 11px ${FONT_BODY}`, '#f2c94c');
    buttons.push(...draftRow(ctx, state));
  } else {
    ctx.fillStyle = '#b3272e';
    ctx.beginPath(); ctx.roundRect(540, 560, 200, 56, 10); ctx.fill();
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 2;
    ctx.stroke();
    textCentered(ctx, 'FIGHT!', 640, 589, `bold 26px ${FONT_DISPLAY}`, '#f3ead2');
    buttons.push({ x: 540, y: 560, w: 200, h: 56, action: 'fight' });
  }
  return buttons;
}
