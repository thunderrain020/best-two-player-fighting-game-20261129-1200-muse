// AABB hurtboxes / hitboxes. Fighters stand on y = ground (feet), so boxes
// are built upward from the feet. Attack boxes extend forward by the move's
// reach, from the fighter's chest height.
import { heightOf } from './fighter.js';
export function hurtBox(f) {
  const h = heightOf(f);
  return { x: f.x - 26, y: f.y - h, w: 52, h };
}
export function attackBox(f, move) {
  if (!move) return null;
  const reach = move.reach;
  const x = f.facing === 1 ? f.x + 10 : f.x - 10 - reach;
  const y = f.y - 118;
  return { x, y, w: reach, h: 74 };
}
export function pushBox(f) {
  return { x: f.x - 23, y: f.y - heightOf(f), w: 46, h: heightOf(f) };
}
export function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
export function projectileBox(p) {
  return { x: p.x - 14, y: p.y - 14, w: 28, h: 28 };
}
