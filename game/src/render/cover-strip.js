// Slim one-line cover strip (cover shot only): the active move's frame data
// as a single pill just above the control bar — no floating banner, no
// second panel. Values are the game's real move data, reach in metres.
import { FIELD } from '../core/config.js';
import { FONT_BODY } from '../data/palette.js';
export function drawCoverStrip(ctx, state) {
  if (!state.coverStrip) return;
  const active = [state.p1, state.p2].find((x) => x.state === 'active' && x.moveDef);
  const f = active || (state.p1.moveDef ? state.p1 : state.p2.moveDef ? state.p2 : state.p1);
  const m = f.moveDef;
  if (!m) return;
  const text = `${m.name.toUpperCase()} · ${m.startup}F / ${m.active}F / ${m.recovery}F · ${-m.bstun} ON BLOCK · ${(m.reach / 96).toFixed(1)}m`;
  ctx.font = `bold 13px ${FONT_BODY}`;
  const w = ctx.measureText(text).width + 36;
  const x = (FIELD.width - w) / 2, y = 654;
  ctx.fillStyle = 'rgba(8,6,12,0.8)';
  ctx.beginPath(); ctx.roundRect(x, y, w, 24, 12); ctx.fill();
  ctx.strokeStyle = '#e8c574';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#f2c94c';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, FIELD.width / 2, y + 13);
}
