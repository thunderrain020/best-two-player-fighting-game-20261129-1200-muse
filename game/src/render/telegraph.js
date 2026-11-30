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
  // Label at the arc's far horizontal end, clear of the fighters: it runs
  // back into the gap between attacker and defender (not forward into the
  // defender's torso, where the old alignment put it) and 60px above the
  // arc end, clear of the guard hexes.
  const lx = cx + f.facing * r;
  const ly = cy - 22 - 60;
  const lab = `REACH ${(f.moveDef.reach / 96).toFixed(1)}m`;
  ctx.fillStyle = 'rgba(127,227,255,0.95)';
  ctx.font = `bold 13px ${FONT_NUM}`;
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(8,6,12,0.85)';
  if (f.facing === 1) { ctx.textAlign = 'right'; ctx.strokeText(lab, lx - 12, ly); ctx.fillText(lab, lx - 12, ly); }
  else { ctx.textAlign = 'left'; ctx.strokeText(lab, lx + 12, ly); ctx.fillText(lab, lx + 12, ly); }
}
// Floor reach ruler: a ticked line on the floor from the attacker's feet to
// the move's full reach, so the range reads in metres at a glance. y is
// groundY+20 so the ruler sits on the floor just below the fighters' feet
// and above the control bar (groundY+60 mapped below the bar, invisible).
export function drawReachRuler(ctx, state, f) {
  if (!state.showReach || !f.moveDef) return;
  const y = FIELD.groundY + 20;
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
  // Right rail (x=1010..1264, y=536..636): head 12px, frame meter w=220,
  // 2 lines max. The old 600px panel at bottom-left (16,536) sat under the
  // fighters' feet and read as a black slab; the rail stays clear of them.
  const x0 = 1010, y0 = 536, w = 254, h = 100;
  ctx.fillStyle = 'rgba(8,6,12,0.78)';
  ctx.beginPath(); ctx.roundRect(x0, y0, w, h, 8); ctx.fill();
  ctx.strokeStyle = '#e8c574';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const head = m ? `${f.def.name.toUpperCase()} · ${m.name.toUpperCase()}` : 'Frame Data — no move active';
  ctx.fillStyle = '#f3ead2';
  ctx.font = `bold 12px ${FONT_BODY}`;
  ctx.fillText(head, x0 + 12, y0 + 16);
  if (!m) {
    ctx.fillStyle = '#9a8f7a';
    ctx.font = `11px ${FONT_NUM}`;
    ctx.fillText('Press F / G / H to see startup, active, recovery', x0 + 12, y0 + 40);
    return;
  }
  // Segmented frame meter: green startup, red active, blue recovery.
  const total = m.startup + m.active + m.recovery;
  const bx = x0 + 12, bw = 220, by = y0 + 30, bh = 14;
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
  // Proportional font: the line is 38 chars and overflows the 230px rail
  // width in 11px monospace, so this uses FONT_BODY like the line below.
  ctx.font = `11px ${FONT_BODY}`;
  ctx.fillText(`ON BLOCK ${-m.bstun}f · ON HIT +${m.hstun - m.recovery}f · REACH ${(m.reach / 96).toFixed(1)}m`, x0 + 12, y0 + 62);
  ctx.fillStyle = '#7fe3ff';
  ctx.font = `bold 11px ${FONT_BODY}`;
  ctx.fillText(state.showReach ? 'READ CALLER · WHIFF PUNISHED' : 'Press F / G / H to see startup, active, recovery', x0 + 12, y0 + 84);
}
