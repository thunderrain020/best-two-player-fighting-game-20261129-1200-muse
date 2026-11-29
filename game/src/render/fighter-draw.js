// Procedural articulated fighters: distinct silhouettes per fighter via
// palette, headgear, build and costume, posed by state. Bodies are drawn in
// a ~150-unit local space and scaled by def.scale so each fighter stands
// 210-240 px tall. Drawn facing right; the caller flips with scale(facing, 1).
// Rim-lit so silhouettes read at thumbnail size.
import { FIELD } from '../core/config.js';
import { drawBody } from './fighter-body.js';
import { drawKO } from './fighter-ko.js';
import { drawWeapon } from './weapons-draw.js';

export function drawFighter(ctx, f, t) {
  const gy = FIELD.groundY;
  const x = f.x;
  const y = gy + f.y;
  const s = f.def.scale || 1.32;
  const w = 34 * (f.def.wide || 1);
  // Contact shadow, sized to the fighter's build.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(x, gy + 10, 26 + w * 0.55, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(f.facing * s, s);
  const crouch = f.state === 'crouch';
  const down = f.state === 'knockdown' || f.state === 'ko';
  const lean = f.state === 'hitstun' ? -0.22 : f.state === 'blockstun' ? -0.1 : f.state === 'dash' ? 0.28 : f.state === 'walk' ? 0.06 : 0;
  if (down) {
    drawKO(ctx, f, t);
    ctx.restore();
    return;
  }
  const squash = crouch ? 0.72 : 1;
  ctx.rotate(lean);
  ctx.scale(1, squash);
  // Front-hand target in local coords, posed by state.
  let hx = 14, hy = -84;
  if (['startup', 'active', 'recovery'].includes(f.state) && f.moveDef) {
    const prog = f.state === 'startup' ? f.moveT / Math.max(1, f.moveDef.startup) : 1;
    hx = 14 + 34 * prog;
    hy = -96 + 4 * prog;
  }
  if (f.state === 'blockstun' || f.guard) { hx = 26; hy = -92; }
  if (f.state === 'hitstun') { hx = 30; hy = -110; }
  if (f.state === 'win') { hx = 6; hy = -128; }
  drawBody(ctx, f, t, { x: hx, y: hy });
  // Hit flash: white silhouette tint over torso and head.
  if (f.flash > 0) {
    ctx.globalAlpha = 0.65;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.roundRect(-w / 2 - 3, -118, w + 6, 62, 10); ctx.fill();
    ctx.beginPath(); ctx.arc(4, -126, 14, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  drawWeapon(ctx, f, t, x + f.facing * hx * s, y + hy * s, s);
}
