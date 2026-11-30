// Readable reach: hitbox / hurtbox / pushbox overlays, the attack's range
// arc in metres, and a full frame-data strip (hitstop, startup, active,
// recovery, on block, on hit, pushback, reach). Shown in Training Lab and
// in the guard screenshot scene, so players learn match-ups and punish
// unsafe heavies. [H] toggles the overlay in Training. Overlays are thin
// (1.5px, 0.3 alpha) so the fighters read through them.
import { FIELD } from '../core/config.js';
import { attackBox, hurtBox, pushBox } from '../entities/hitbox.js';
import { FONT_NUM, FONT_BODY } from '../data/palette.js';
function box(ctx, b, color, fill) {
  const y = b.y + FIELD.groundY;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(b.x, y, b.w, b.h);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(b.x, y, b.w, b.h);
  }
}
export function drawHitboxes(ctx, state) {
  if (!state.showReach) return;
  for (const f of [state.p1, state.p2]) {
    box(ctx, hurtBox(f), 'rgba(80,220,120,0.3)');
    box(ctx, pushBox(f), 'rgba(90,160,255,0.3)');
    if (f.moveDef) {
      const ab = attackBox(f, f.moveDef);
      if (ab) box(ctx, ab, 'rgba(255,70,60,0.3)', 'rgba(255,70,60,0.06)');
    }
  }
}
export function drawReachArc(ctx, state, f) {
  if ((!state.showReach && !state.showReachArc) || !f.moveDef) return;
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
  if (state.hideReachLabels) return; // draft shot: arcs only, labels collide
  // Label at the arc's far horizontal end, clear of the fighters.
  const lx = cx + f.facing * r;
  const ly = cy - 22;
  const lab = `REACH ${(f.moveDef.reach / 96).toFixed(1)}m`;
  ctx.fillStyle = 'rgba(127,227,255,0.95)';
  ctx.font = `bold 13px ${FONT_NUM}`;
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(8,6,12,0.85)';
  if (f.facing === 1) { ctx.textAlign = 'left'; ctx.strokeText(lab, lx + 8, ly); ctx.fillText(lab, lx + 8, ly); }
  else { ctx.textAlign = 'right'; ctx.strokeText(lab, lx - 8, ly); ctx.fillText(lab, lx - 8, ly); }
}
// Floor reach ruler: a ticked line on the floor from the attacker's feet to
// the move's full reach, so the range reads in metres at a glance. y is
// groundY+60 so the ruler clears the frame strip panel above the floor.
export function drawReachRuler(ctx, state, f) {
  if (!state.showReach || !f.moveDef) return;
  const y = FIELD.groundY + 60;
  const x0 = f.x;
  const x1 = f.x + f.facing * f.moveDef.reach;
  ctx.strokeStyle = 'rgba(127,227,255,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
  for (const x of [x0, x1, (x0 + x1) / 2]) {
    ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x, y + 6); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(127,227,255,0.95)';
  ctx.font = `bold 11px ${FONT_NUM}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${(f.moveDef.reach / 96).toFixed(1)}m`, (x0 + x1) / 2, y + 13);
}
export function drawFrameStrip(ctx, state) {
  if (state.mode !== 'training' && !state.showReach) return;
  // The fighter mid-move reads the strip — prefer the one in active frames.
  const active = [state.p1, state.p2].find((x) => x.state === 'active' && x.moveDef);
  const f = active || (state.p1.moveDef ? state.p1 : state.p2.moveDef ? state.p2 : state.p1);
  const m = f.moveDef;
  // Docked low-left at y=590..690, narrow enough (x 16..436) to stay clear
  // of P1's feet and legs: header, full-width frame meter, on-block line,
  // read-caller line.
  const y0 = 590, w = 420, h = 100;
  ctx.fillStyle = 'rgba(8,6,12,0.78)';
  ctx.fillRect(16, y0, w, h);
  ctx.strokeStyle = '#e8c574';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(16, y0, w, h);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const head = state.trainingDummy
    ? `TRAINING DUMMY · ${state.trainingDummy} — ${f.def.name.toUpperCase()} · ${m ? m.name.toUpperCase() : ''}`
    : m ? `${f.def.name} — ${m.name}` : 'Frame Data — no move active';
  ctx.fillStyle = '#f3ead2';
  ctx.font = `bold 12px ${FONT_BODY}`;
  ctx.fillText(head, 28, y0 + 16);
  if (!m) {
    ctx.fillStyle = '#9a8f7a';
    ctx.font = `12px ${FONT_NUM}`;
    ctx.fillText('Press F / G / H to see startup, active, recovery', 28, y0 + 40);
    return;
  }
  // Segmented frame meter: green startup, red active, blue recovery.
  const total = m.startup + m.active + m.recovery;
  const bx = 28, bw = 392, by = y0 + 30, bh = 14;
  const segs = [[m.startup, '#3fae5a', `S${m.startup}`], [m.active, '#e64848', `A${m.active}`], [m.recovery, '#4f7df3', `R${m.recovery}`]];
  let sx = bx;
  for (const [n, col, lab] of segs) {
    const sw = (bw * n) / total;
    ctx.fillStyle = col;
    ctx.fillRect(sx, by, sw, bh);
    if (sw > 22) {
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold 10px ${FONT_NUM}`;
      ctx.fillText(lab, sx + 3, by + 7);
    }
    sx += sw;
  }
  ctx.strokeStyle = '#0d0a10';
  ctx.lineWidth = 1;
  ctx.strokeRect(bx, by, bw, bh);
  ctx.fillStyle = '#f3ead2';
  ctx.font = `12px ${FONT_NUM}`;
  ctx.fillText(`ON BLOCK ${-m.bstun}f · ON HIT +${m.hstun - m.recovery}f · PUSHBACK ${((m.bstun + 4) / 96).toFixed(1)}m · REACH ${(m.reach / 96).toFixed(1)}m`, 28, y0 + 62);
  ctx.fillStyle = '#7fe3ff';
  ctx.font = `bold 12px ${FONT_BODY}`;
  ctx.fillText(state.showReach ? 'READ CALLER · WHIFF PUNISHED · 3f INTO 8f RECOVERY' : 'Press F / G / H to see startup, active, recovery', 28, y0 + 84);
}
