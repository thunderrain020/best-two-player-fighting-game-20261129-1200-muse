// Slim one-line cover strip (cover shot only): the active move's frame data
// as a single pill just above the control bar — no floating banner, no
// second panel. Values are the game's real move data, reach in metres.
// HITSTOP and the input-buffer window live on the pill now (they were a
// floating callout line over the spark); the combo count reads as a small
// combo readout at the left edge, not a callout.
import { FIELD, BUFFER_FRAMES } from '../core/config.js';
import { FONT_BODY } from '../data/palette.js';
export function drawCoverStrip(ctx, state) {
  if (!state.coverStrip) return;
  const active = [state.p1, state.p2].find((x) => x.state === 'active' && x.moveDef);
  const f = active || (state.p1.moveDef ? state.p1 : state.p2.moveDef ? state.p2 : state.p1);
  const m = f.moveDef;
  if (!m) return;
  const text = `${m.name.toUpperCase()} · ${m.startup}F / ${m.active}F / ${m.recovery}F · ${-m.bstun} ON BLOCK · ${(m.reach / 96).toFixed(1)}m · HITSTOP ${state.hitstop}f · ${BUFFER_FRAMES}f BUFFER`;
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
  // Combo readout: small, left edge, clear of the fighters and the single
  // callout line above. Reads as the combo counter, not a second callout.
  if (state.p1.combo >= 2) {
    ctx.font = `bold 20px ${FONT_BODY}`;
    ctx.textAlign = 'left';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(8,6,12,0.85)';
    ctx.strokeText(`${state.p1.combo}-HIT! · ${state.p1.comboDmg} DMG`, 20, 200);
    ctx.fillStyle = '#f2c94c';
    ctx.fillText(`${state.p1.combo}-HIT! · ${state.p1.comboDmg} DMG`, 20, 200);
  }
}
