// Readable reach: the attack's range arc and a compact frame-data strip.
// Shown in Training Lab and in the guard screenshot scene, so players learn
// match-ups and punish unsafe heavies.
import { attackBox } from '../entities/hitbox.js';
import { FONT_NUM, FONT_BODY } from '../data/palette.js';
export function drawReachArc(ctx, state, f) {
  if (!state.showReach || !f.moveDef) return;
  const box = attackBox(f, f.moveDef);
  if (!box) return;
  ctx.strokeStyle = 'rgba(127,227,255,0.85)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 5]);
  ctx.strokeRect(box.x, box.y, box.w, box.h);
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(127,227,255,0.9)';
  ctx.font = `12px ${FONT_NUM}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${f.moveDef.name} · reach ${f.moveDef.reach}`, box.x, box.y - 12);
}
export function drawFrameStrip(ctx, state) {
  if (state.mode !== 'training' && !state.showReach) return;
  const f = state.p1;
  const m = f.moveDef;
  const lines = m
    ? [`${m.name}`, `startup ${m.startup}f · active ${m.active}f · recovery ${m.recovery}f`, `on block ${-m.bstun}f · on hit +${m.hstun - m.recovery}f`]
    : ['Frame Data — no move active', 'Press F / G / H to see startup, active, recovery'];
  ctx.fillStyle = 'rgba(8,6,12,0.72)';
  ctx.fillRect(16, 556, 330, 66);
  ctx.strokeStyle = '#e8c574';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(16, 556, 330, 66);
  ctx.fillStyle = '#f3ead2';
  ctx.font = `bold 13px ${FONT_BODY}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(lines[0], 28, 574);
  ctx.fillStyle = '#9a8f7a';
  ctx.font = `12px ${FONT_NUM}`;
  ctx.fillText(lines[1], 28, 594);
  if (lines[2]) ctx.fillText(lines[2], 28, 610);
}
