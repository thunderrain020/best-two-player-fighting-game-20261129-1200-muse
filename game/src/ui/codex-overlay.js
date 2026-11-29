// Frame-Data Codex: every move with startup / active / recovery, reach,
// damage and type — the match-up you can learn, readable in-game.
import { FIELD } from '../core/config.js';
import { PALETTE, FONT_DISPLAY, FONT_BODY, FONT_NUM } from '../data/palette.js';
import { MOVES, moveFor } from '../data/moves.js';
import { textCentered } from './pills.js';
export function drawCodex(ctx, state) {
  const buttons = [];
  ctx.fillStyle = 'rgba(8,6,12,0.82)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  textCentered(ctx, 'FRAME-DATA CODEX', 640, 70, `bold 36px ${FONT_DISPLAY}`, PALETTE.brass);
  const fid = state.p1.def.id;
  const ids = Object.keys(MOVES).filter((id) => !['GUARD', 'PARRY', 'DASHF', 'DASHB'].includes(id));
  ctx.font = `bold 13px ${FONT_BODY}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = PALETTE.muted;
  ctx.fillText('MOVE', 90, 116);
  ctx.fillText('START', 415, 116);
  ctx.fillText('ACTIVE', 495, 116);
  ctx.fillText('RECOV', 575, 116);
  ctx.fillText('ON-BLK', 655, 116);
  ctx.fillText('REACH', 735, 116);
  ctx.fillText('DMG', 815, 116);
  ctx.fillText('TYPE', 885, 116);
  ctx.fillText('FIGHTER SPECIAL', 975, 116);
  ids.forEach((id, i) => {
    const m = moveFor(fid, id);
    const y = 140 + i * 30;
    const col = i % 2 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0)';
    ctx.fillStyle = col;
    ctx.fillRect(70, y - 14, 1140, 28);
    ctx.fillStyle = '#f3ead2';
    ctx.font = `13px ${FONT_BODY}`;
    ctx.fillText(m.name, 90, y);
    ctx.font = `13px ${FONT_NUM}`;
    ctx.fillText(String(m.startup), 415, y);
    ctx.fillText(String(m.active), 495, y);
    ctx.fillText(String(m.recovery), 575, y);
    ctx.fillText(`${-m.bstun}f`, 655, y);
    ctx.fillText(`${(m.reach / 96).toFixed(1)}m`, 735, y);
    ctx.fillText(String(m.dmg), 815, y);
    ctx.fillText(m.type, 885, y);
    ctx.font = `12px ${FONT_BODY}`;
    ctx.fillStyle = PALETTE.muted;
    ctx.fillText(id === 'SP1' || id === 'SP2' || id === 'SP3' || id === 'SUPER' ? state.p1.def[`${id.toLowerCase()}Name`] || '' : '', 975, y);
  });
  textCentered(ctx, 'Punish window: a heavy blocked at -6f is yours. Just Guard within 4f of impact for +4f.', 640, 660, `13px ${FONT_BODY}`, PALETTE.muted);
  ctx.fillStyle = '#b3272e';
  ctx.beginPath(); ctx.roundRect(560, 606, 160, 40, 8); ctx.fill();
  textCentered(ctx, 'CLOSE  [C]', 640, 627, `bold 14px ${FONT_BODY}`, '#f3ead2');
  buttons.push({ x: 560, y: 606, w: 160, h: 40, action: 'close-codex' });
  return buttons;
}
