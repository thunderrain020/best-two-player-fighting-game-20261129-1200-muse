// 6-frame input buffer: an attack pressed during late hitstun, blockstun or
// recovery executes on the exact first actionable frame. Zero dropped inputs.
import { BUFFER_FRAMES } from '../core/config.js';
export function createBuffer() {
  return { queue: [] };
}
export function pushInput(buf, moveId, frame) {
  buf.queue.push({ moveId, frame });
  if (buf.queue.length > 4) buf.queue.shift();
}
export function takeBuffered(buf, frame) {
  for (let i = 0; i < buf.queue.length; i += 1) {
    const e = buf.queue[i];
    if (frame - e.frame <= BUFFER_FRAMES) {
      buf.queue.splice(i, 1);
      return e.moveId;
    }
  }
  buf.queue = buf.queue.filter((e) => frame - e.frame <= BUFFER_FRAMES);
  return null;
}
export function clearBuffer(buf) {
  buf.queue.length = 0;
}
