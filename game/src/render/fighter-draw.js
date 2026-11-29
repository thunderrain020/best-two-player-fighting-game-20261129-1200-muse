// Procedural articulated fighters: distinct silhouettes per fighter via
// palette, headgear and build, posed by state. Drawn facing right; the caller
// flips with scale(facing, 1). Rim-lit so silhouettes read at thumbnail size.
import { FIELD } from '../core/config.js';
import { drawWeapon } from './weapons-draw.js';

function limb(ctx, x1, y1, x2, y2, w, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = w;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function headgear(ctx, f) {
  const d = f.def;
  ctx.fillStyle = d.accent;
  switch (d.gear) {
    case 'welder-hat':
      ctx.fillRect(-14, -140, 30, 8);
      ctx.fillRect(-8, -152, 18, 14);
      ctx.fillStyle = '#7fe3ff';
      ctx.fillRect(-6, -148, 12, 5);
      break;
    case 'hood':
      ctx.fillStyle = d.cloth;
      ctx.beginPath(); ctx.arc(2, -126, 16, Math.PI * 0.9, Math.PI * 2.05); ctx.fill();
      break;
    case 'apron':
      ctx.fillStyle = '#3a2a1a';
      ctx.fillRect(-12, -138, 24, 6);
      break;
    case 'talisman':
      ctx.fillStyle = '#f2c94c';
      ctx.fillRect(14, -132, 10, 14);
      ctx.fillStyle = '#b3272e';
      ctx.font = 'bold 9px Georgia, serif';
      ctx.fillText('封', 15, -121);
      break;
    case 'cloak':
      ctx.fillStyle = d.cloth;
      ctx.beginPath(); ctx.moveTo(-12, -140); ctx.lineTo(16, -140); ctx.lineTo(10, -112); ctx.lineTo(-12, -118); ctx.closePath(); ctx.fill();
      break;
    case 'bamboo-hat':
      ctx.fillStyle = '#c9a227';
      ctx.beginPath(); ctx.moveTo(-18, -134); ctx.lineTo(20, -134); ctx.lineTo(2, -146); ctx.closePath(); ctx.fill();
      break;
    default: break;
  }
}
export function drawFighter(ctx, f, t) {
  const gy = FIELD.groundY;
  const x = f.x;
  const y = gy + f.y;
  // Contact shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(x, gy + 10, 34, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(f.facing, 1);
  const d = f.def;
  const crouch = f.state === 'crouch';
  const down = f.state === 'knockdown' || f.state === 'ko';
  const lean = f.state === 'hitstun' ? -0.22 : f.state === 'blockstun' ? -0.1 : f.state === 'dash' ? 0.28 : f.state === 'walk' ? 0.06 : 0;
  if (down) {
    // Lying flat, knocked down.
    ctx.fillStyle = d.cloth;
    ctx.beginPath(); ctx.ellipse(0, -12, 52, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = d.skin;
    ctx.beginPath(); ctx.arc(-56, -12, 12, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    return;
  }
  const squash = crouch ? 0.72 : 1;
  ctx.rotate(lean);
  ctx.scale(1, squash);
  // Legs.
  const swing = f.state === 'walk' ? Math.sin(f.walkPhase) * 12 : 0;
  const air = !f.onGround;
  limb(ctx, 0, -56, -12 + swing, air ? -26 : 0, 11, '#241d18');
  limb(ctx, 0, -56, 12 - swing, air ? -30 : 0, 11, '#2e241c');
  // Torso.
  ctx.fillStyle = d.cloth;
  ctx.beginPath();
  ctx.roundRect(-17, -108, 34, 56, 9);
  ctx.fill();
  // Belt / sash.
  ctx.fillStyle = d.accent;
  ctx.fillRect(-17, -60, 34, 7);
  // Back arm.
  limb(ctx, -8, -96, -22, -66, 9, d.skin);
  // Front arm: extended while attacking.
  let hx = 14, hy = -84;
  if (['startup', 'active', 'recovery'].includes(f.state) && f.moveDef) {
    const prog = f.state === 'startup' ? f.moveT / Math.max(1, f.moveDef.startup) : 1;
    hx = 14 + 34 * prog;
    hy = -96 + 4 * prog;
  }
  if (f.state === 'blockstun' || f.guard) { hx = 26; hy = -92; }
  if (f.state === 'win') { hx = 6; hy = -128; }
  limb(ctx, 8, -96, hx, hy, 10, d.skin);
  // Head.
  ctx.fillStyle = d.skin;
  ctx.beginPath(); ctx.arc(4, -122, 13, 0, Math.PI * 2); ctx.fill();
  // Eyes.
  ctx.fillStyle = '#141210';
  ctx.beginPath(); ctx.arc(10, -124, 2, 0, Math.PI * 2); ctx.fill();
  headgear(ctx, f);
  // Rim light on the lit edge.
  ctx.strokeStyle = d.accent;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(16, -106); ctx.lineTo(16, -58); ctx.stroke();
  ctx.globalAlpha = 1;
  // Hit flash: white silhouette tint.
  if (f.flash > 0) {
    ctx.globalAlpha = 0.65;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.roundRect(-17, -108, 34, 56, 9); ctx.fill();
    ctx.beginPath(); ctx.arc(4, -122, 13, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  drawWeapon(ctx, f, t, hx, hy);
}
