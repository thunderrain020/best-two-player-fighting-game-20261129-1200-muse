// Readable reach: hitbox / hurtbox / pushbox overlays, the attack's range
// arc in px, and a full frame-data strip (hitstop, startup, active,
// recovery, on block, on hit, pushback, reach). Shown in Training Lab and
// in the guard screenshot scene, so players learn match-ups and punish
// unsafe heavies. [H] toggles the overlay in Training.
import { FIELD } from '../core/config.js';
import { attackBox, hurtBox, pushBox } from '../entities/hitbox.js';
import { FONT_NUM, FONT_BODY } from '../data/palette.js';
function box(ctx, b, color, fill) {
  const y = b.y + FIELD.groundY;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.strokeRect(b.x, y, b.w, b.h);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(b.x, y, b.w, b.h);
  }
}
export function drawHitboxes(ctx, state) {
  if (!state.showReach) return;
  for (const f of [state.p1, state.p2]) {
    box(ctx, hurtBox(f), 'rgba(80,220,120,0.95)');
    box(ctx, pushBox(f), 'rgba(90,160,255,0.8)');
    if (f.moveDef) {
      const ab = attackBox(f, f.moveDef);
      if (ab) box(ctx, ab, 'rgba(255,70,60,0.95)', 'rgba(255,70,60,0.18)');
    }
  }
}
export function drawReachArc(ctx, state, f) {
  if (!state.showReach || !f.moveDef) return;
  const b = attackBox(f, f.moveDef);
  if (!b) return;
  const cx = f.x;
  const cy = FIELD.groundY + b.y + b.h / 2;
  const r = f.moveDef.reach;
  ctx.strokeStyle = 'rgba(127,227,255,0.9)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([6, 5]);
  ctx.beginPath();
  ctx.arc(cx, cy, r, f.facing === 1 ? -0.7 : Math.PI - 0.7, f.facing === 1 ? 0.7 : Math.PI + 0.7);
  ctx.stroke();
  ctx.setLineDash([]);
  // Label below the arc's lower end, on the floor clear of the frame strip.
  const lx = cx + f.facing * r * Math.cos(0.7);
  const ly = cy + r * Math.sin(0.7) + 18;
  ctx.fillStyle = 'rgba(127,227,255,0.95)';
  ctx.font = `bold 13px ${FONT_NUM}`;
  ctx.textBaseline = 'middle';
  if (f.facing === 1) { ctx.textAlign = 'right'; ctx.fillText(`REACH ${f.moveDef.reach}px`, lx - 8, ly); }
  else { ctx.textAlign = 'left'; ctx.fillText(`REACH ${f.moveDef.reach}px`, lx + 8, ly); }
}
export function drawFrameStrip(ctx, state) {
  if (state.mode !== 'training' && !state.showReach) return;
  // The fighter mid-move reads the strip — prefer the one in active frames.
  const active = [state.p1, state.p2].find((x) => x.state === 'active' && x.moveDef);
  const f = active || (state.p1.moveDef ? state.p1 : state.p2.moveDef ? state.p2 : state.p1);
  const m = f.moveDef;
  const lines = m
    ? [`${f.def.name} — ${m.name}`, `HITSTOP ${m.hs}f · STARTUP ${m.startup}f · ACTIVE ${m.active}f · RECOVERY ${m.recovery}f`, `ON BLOCK ${-m.bstun}f · ON HIT +${m.hstun - m.recovery}f · PUSHBACK ${m.bstun + 4}px · REACH ${m.reach}px`]
    : ['Frame Data — no move active', 'Press F / G / H to see startup, active, recovery', ''];
  ctx.fillStyle = 'rgba(8,6,12,0.78)';
  ctx.fillRect(16, 548, 560, 74);
  ctx.strokeStyle = '#e8c574';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(16, 548, 560, 74);
  ctx.fillStyle = '#f3ead2';
  ctx.font = `bold 13px ${FONT_BODY}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(lines[0], 28, 566);
  ctx.fillStyle = '#9a8f7a';
  ctx.font = `12px ${FONT_NUM}`;
  ctx.fillText(lines[1], 28, 586);
  if (lines[2]) ctx.fillText(lines[2], 28, 606);
}
