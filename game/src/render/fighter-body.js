// Articulated martial-arts bodies: multi-part limbs with real joints, bold
// 3px ink outlines (#0d0a10) and warm rim-lighting, drawn in a ~150-unit
// local space (feet at 0,0, facing right). The caller scales by the
// fighter's def.scale so each stands 210-240 px tall on stage. hand is the
// front-hand target in local coords, computed by fighter-draw.js.
import { headgear } from './fighter-headgear.js';
const INK = '#0d0a10';
function seg(ctx, x1, y1, x2, y2, w, color) {
  ctx.strokeStyle = INK; ctx.lineWidth = w + 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.strokeStyle = color; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function joint(ctx, x, y, r, color) {
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x, y, r + 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function leg(ctx, hx, hy, kx, ky, fx, fy, c, boot) {
  seg(ctx, hx, hy, kx, ky, 13, c);
  seg(ctx, kx, ky, fx, fy, 11, c);
  joint(ctx, kx, ky, 5, c);
  ctx.fillStyle = boot;
  ctx.beginPath(); ctx.ellipse(fx + 4, -3, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
}
function costume(ctx, f, t, w) {
  const d = f.def;
  const x0 = -w / 2, x1 = w / 2;
  if (f.def.id === 'sora') {
    ctx.fillStyle = d.cloth;
    ctx.beginPath(); ctx.moveTo(x0, -58); ctx.lineTo(x1 + 4, -58); ctx.lineTo(x1 + 14, -14); ctx.lineTo(x0 - 12, -12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = d.accent;
    ctx.beginPath(); ctx.arc(6, -96, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(6, -84, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (f.def.id === 'kaelen') {
    const wv = Math.sin(t * 3) * 7;
    ctx.strokeStyle = d.accent; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-6, -62);
    ctx.quadraticCurveTo(-34, -52 + wv, -52, -38 + wv * 1.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-4, -70);
    ctx.quadraticCurveTo(-28, -64 - wv, -44, -52 - wv); ctx.stroke();
  } else if (f.def.id === 'bram') {
    ctx.fillStyle = '#3a2a1a';
    ctx.beginPath(); ctx.roundRect(x0 + 3, -108, w - 6, 66, 6); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = d.accent;
    ctx.beginPath(); ctx.arc(x0 + 4, -102, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x1 - 4, -102, 7, 0, Math.PI * 2); ctx.fill();
  } else if (f.def.id === 'meiling') {
    ctx.fillStyle = d.cloth;
    ctx.beginPath(); ctx.moveTo(x0, -58); ctx.lineTo(x1, -58); ctx.lineTo(x1 + 13, -4); ctx.lineTo(x0 - 13, -4); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#f2c94c';
    ctx.save(); ctx.translate(-20, -96 + Math.sin(t * 2.4) * 3); ctx.rotate(-0.2);
    ctx.fillRect(-3, -7, 7, 14); ctx.restore();
  } else if (f.def.id === 'vespera') {
    ctx.fillStyle = d.cloth;
    ctx.beginPath(); ctx.moveTo(x0 - 2, -110); ctx.lineTo(x1 + 2, -110); ctx.lineTo(x1 + 12, 0); ctx.lineTo(x0 - 12, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    // Long split down the cloak.
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(2, -106); ctx.lineTo(4, -6); ctx.stroke();
  } else if (f.def.id === 'taro') {
    ctx.fillStyle = d.cloth;
    ctx.beginPath(); ctx.moveTo(x0 - 2, -108); ctx.lineTo(x1 + 2, -108); ctx.lineTo(x1 + 15, -28); ctx.lineTo(x0 - 15, -28); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = d.accent;
    ctx.beginPath(); ctx.moveTo(-3, -106); ctx.lineTo(7, -106); ctx.lineTo(9, -34); ctx.lineTo(-5, -34); ctx.closePath(); ctx.fill();
  }
}
export function drawBody(ctx, f, t, hand) {
  const d = f.def;
  const w = 34 * (d.wide || 1);
  const crouch = f.state === 'crouch';
  const air = !f.onGround;
  const swing = f.state === 'walk' ? Math.sin(f.walkPhase) * 12 : 0;
  const dash = f.state === 'dash';
  let bk, fk, bf, ff;
  if (crouch) { bk = [-16, -22]; fk = [16, -22]; bf = [-19, 0]; ff = [19, 0]; }
  else if (air) { bk = [-14, -26]; fk = [14, -28]; bf = [-26, -14]; ff = [24, -18]; }
  else if (dash) { bk = [-16, -34]; fk = [8, -30]; bf = [-36, -2]; ff = [22, -6]; }
  else { bk = [-10 + swing * 0.5, -30]; fk = [12 - swing * 0.5, -30]; bf = [-16 + swing, 0]; ff = [16 - swing, 0]; }
  const hipY = crouch ? -46 : -60;
  const pants = f.def.id === 'vespera' ? d.cloth : '#241d18';
  const pants2 = f.def.id === 'vespera' ? d.cloth : '#2e241c';
  leg(ctx, 0, hipY, bk[0], bk[1], bf[0], bf[1], pants, '#1a140f');
  leg(ctx, 0, hipY, fk[0], fk[1], ff[0], ff[1], pants2, '#241a12');
  // Torso + costume: a broad sculpted chest volume with shoulder pads.
  const top = crouch ? -96 : -112;
  ctx.fillStyle = d.cloth;
  ctx.beginPath(); ctx.roundRect(-w / 2 - 3, top, w + 6, 58, 10); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  joint(ctx, -w / 2 + 1, top + 12, 8, d.cloth);
  joint(ctx, w / 2 - 1, top + 12, 8, d.cloth);
  costume(ctx, f, t, w);
  ctx.fillStyle = d.accent; ctx.fillRect(-w / 2, -60, w, 7);
  // Back arm (resting) and front arm (to the hand target).
  seg(ctx, -6, -98, -20, -76, 11, d.skin);
  seg(ctx, -20, -76, -24, -60, 10, d.skin);
  joint(ctx, -20, -76, 5, d.skin);
  const fe = [(8 + hand.x) / 2 + 4, (-98 + hand.y) / 2 + 6];
  seg(ctx, 8, -98, fe[0], fe[1], 12, d.skin);
  seg(ctx, fe[0], fe[1], hand.x, hand.y, 11, d.skin);
  joint(ctx, fe[0], fe[1], 6, d.skin);
  joint(ctx, hand.x, hand.y, 7, d.skin);
  // Head + headgear.
  ctx.fillStyle = d.skin;
  ctx.beginPath(); ctx.arc(4, -124, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#141210';
  ctx.beginPath(); ctx.arc(10, -126, 2.2, 0, Math.PI * 2); ctx.fill();
  headgear(ctx, f, t);
  // Rim light on the lit edge.
  ctx.strokeStyle = d.accent; ctx.globalAlpha = 0.55; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(w / 2 - 1, top + 4); ctx.lineTo(w / 2 - 1, -60); ctx.stroke();
  ctx.globalAlpha = 1;
}
