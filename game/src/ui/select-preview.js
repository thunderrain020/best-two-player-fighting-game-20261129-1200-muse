// P1/P2 full-body preview panel for the Select screen: the selected
// fighter's sculpted figure at 1.45x with signature weapon, plus the
// per-move frame table (Startup / Active / Recovery / On Block / Reach).
import { FONT_DISPLAY, FONT_BODY, FONT_NUM } from '../data/palette.js';
import { FIGHTERS } from '../data/fighters.js';
import { moveFor } from '../data/moves.js';
import { drawBody } from '../render/fighter-body.js';
import { drawWeapon } from '../render/weapons-draw.js';
const TABLE_MOVES = ['LP', 'HP', 'SP1', 'SP2', 'SP3'];
function frameTable(ctx, x0, y0, def) {
  ctx.fillStyle = '#9a8f7a';
  ctx.font = `bold 10px ${FONT_NUM}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('MOVE', x0 + 12, y0);
  const cols = [['S', 150], ['A', 188], ['R', 226], ['BLK', 266], ['RCH', 304]];
  ctx.textAlign = 'center';
  for (const [lab, dx] of cols) ctx.fillText(lab, x0 + dx, y0);
  TABLE_MOVES.forEach((id, i) => {
    const m = moveFor(def.id, id);
    if (!m) return;
    const y = y0 + 22 + i * 20;
    ctx.fillStyle = '#f3ead2';
    ctx.font = `11px ${FONT_BODY}`;
    ctx.textAlign = 'left';
    ctx.fillText(m.name, x0 + 12, y);
    ctx.fillStyle = '#9a8f7a';
    ctx.font = `11px ${FONT_NUM}`;
    ctx.textAlign = 'center';
    const vals = [String(m.startup), String(m.active), String(m.recovery), String(-m.bstun), `${(m.reach / 96).toFixed(1)}m`];
    vals.forEach((v, j) => ctx.fillText(v, x0 + cols[j][1], y));
  });
}
export function previewPanel(ctx, state, side) {
  const x0 = side === 0 ? 40 : 920;
  const def = FIGHTERS[side === 0 ? state.selP1 : state.selP2];
  const t = state.frame / 60;
  const facing = side === 0 ? 1 : -1;
  ctx.fillStyle = 'rgba(8,6,12,0.78)';
  ctx.beginPath(); ctx.roundRect(x0, 96, 320, 444, 10); ctx.fill();
  ctx.strokeStyle = def.accent;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = side === 0 ? '#e64848' : '#4f7df3';
  ctx.font = `bold 15px ${FONT_DISPLAY}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(side === 0 ? 'P1' : 'P2', x0 + 14, 122);
  ctx.fillStyle = '#f3ead2';
  ctx.font = `bold 16px ${FONT_DISPLAY}`;
  ctx.fillText(def.name.toUpperCase(), x0 + 44, 122);
  ctx.fillStyle = '#f2c94c';
  ctx.font = `bold 11px ${FONT_BODY}`;
  ctx.fillText(def.arch || '', x0 + 14, 144);
  ctx.fillStyle = '#f3ead2';
  ctx.font = `11px ${FONT_BODY}`;
  ctx.fillText(def.title, x0 + 14, 160);
  // Full-body figure + signature weapon in the front hand.
  const mock = { def, state: 'idle', onGround: true, walkPhase: 0, moveDef: null, facing };
  ctx.save();
  ctx.translate(x0 + 160, 400);
  ctx.scale(facing * 1.45, 1.45);
  drawBody(ctx, mock, t, { x: 14, y: -84 });
  ctx.restore();
  drawWeapon(ctx, mock, t, x0 + 160 + facing * 14 * 1.45, 400 - 84 * 1.45, 1.45);
  frameTable(ctx, x0, 424, def);
}
