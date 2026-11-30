// Sculpted bodies: tapered shaded limbs, 3.5px ink (#0d0a10), 2px rim-light,
// ~150-unit local space (feet 0,0, facing right). Caller scales by
// def.scale so each stands >=396 px at the 1.18x camera zoom. Limbs taper
// joint to joint with a darker shade strip on the back edge; the head is an
// angular face plane, not a ball. hand is the front-hand target (fighter-draw.js).
import { headgear } from './fighter-headgear.js';
import { costume } from './fighter-costume.js';
const INK = '#0d0a10';
function shade(hex) {
  const n = parseInt(hex.slice(1), 16);
  const d = (v) => Math.max(0, Math.round(v * 0.55));
  return `rgb(${d((n >> 16) & 255)},${d((n >> 8) & 255)},${d(n & 255)})`;
}
// Tapered limb: filled quad w1 -> w2, ink outline, shade strip on back edge.
function taper(ctx, x1, y1, w1, x2, y2, w2, color) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const q = (a, b, c, e) => { ctx.beginPath(); ctx.moveTo(x1 + nx * a, y1 + ny * a); ctx.lineTo(x2 + nx * b, y2 + ny * b); ctx.lineTo(x2 - nx * c, y2 - ny * c); ctx.lineTo(x1 - nx * e, y1 - ny * e); ctx.closePath(); };
  q(w1 / 2, w2 / 2, w2 / 2, w1 / 2);
  ctx.fillStyle = color; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.stroke();
  q(w1 * 0.08, w2 * 0.08, w2 * 0.42, w1 * 0.42);
  ctx.fillStyle = shade(color); ctx.globalAlpha = 0.5; ctx.fill(); ctx.globalAlpha = 1;
}
function joint(ctx, x, y, r, color) {
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x, y, r + 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function leg(ctx, hx, hy, kx, ky, fx, fy, c, boot) {
  taper(ctx, hx, hy, 15, kx, ky, 12, c);
  taper(ctx, kx, ky, 12, fx, fy, 9, c);
  joint(ctx, kx, ky, 5, c);
  ctx.fillStyle = boot;
  ctx.beginPath(); ctx.ellipse(fx + 4, -3, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
}
export function drawBody(ctx, f, t, hand) {
  const d = f.def, w = 34 * (d.wide || 1);
  const crouch = f.state === 'crouch', air = !f.onGround;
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
  // Torso + costume: broad sculpted chest volume with shoulder pads.
  const top = crouch ? -96 : -112;
  ctx.fillStyle = d.cloth;
  ctx.beginPath(); ctx.roundRect(-w / 2 - 3, top, w + 6, 58, 10); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke();
  // Bram's 1.4x broad brass pauldrons + gauntlets: bigger brass shoulder
  // discs; his forearms draw thicker below.
  const bram = f.def.id === 'bram';
  const sR = bram ? 11 : 8, sC = bram ? '#c98a4a' : d.cloth;
  joint(ctx, -w / 2 + 1, top + 12, sR, sC);
  joint(ctx, w / 2 - 1, top + 12, sR, sC);
  costume(ctx, f, t, w);
  ctx.fillStyle = d.accent; ctx.fillRect(-w / 2, -60, w, 7);
  // Back arm (resting) and front arm (to the hand target) — tapered.
  const aW = bram ? 15 : 12, fW = bram ? 13 : 11;
  taper(ctx, -6, -98, aW, -20, -76, fW, d.skin);
  taper(ctx, -20, -76, fW, -24, -60, 9, d.skin);
  joint(ctx, -20, -76, 5, d.skin);
  const fe = [(8 + hand.x) / 2 + 4, (-98 + hand.y) / 2 + 6];
  taper(ctx, 8, -98, aW, fe[0], fe[1], fW, d.skin);
  taper(ctx, fe[0], fe[1], fW, hand.x, hand.y, 9, d.skin);
  joint(ctx, fe[0], fe[1], 6, d.skin);
  joint(ctx, hand.x, hand.y, 7, d.skin);
  // Head: angular face plane (crown arc, straight jaw, rounded chin).
  ctx.fillStyle = d.skin;
  ctx.beginPath();
  ctx.moveTo(-9, -128);
  ctx.quadraticCurveTo(-12, -140, 2, -140);
  ctx.quadraticCurveTo(15, -140, 16, -128);
  ctx.lineTo(13, -114);
  ctx.quadraticCurveTo(10, -106, 2, -106);
  ctx.quadraticCurveTo(-6, -106, -9, -114);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke();
  ctx.fillStyle = '#141210';
  ctx.beginPath(); ctx.arc(10, -126, 2.2, 0, Math.PI * 2); ctx.fill();
  headgear(ctx, f, t);
  // Rim light on the lit (front) edge.
  ctx.strokeStyle = d.accent; ctx.globalAlpha = 0.55; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(w / 2 - 1, top + 4); ctx.lineTo(w / 2 - 1, -60); ctx.stroke();
  ctx.globalAlpha = 1;
}
