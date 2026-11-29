// Pill and keycap drawing helpers. Text is always vertically centred with
// textBaseline 'middle' at pillY + pillH / 2, and labels are centred in the
// remaining space after a [KEY] square, with equal left/right padding.
import { FONT_BODY, FONT_NUM } from '../data/palette.js';
export function pill(ctx, x, y, w, h, fill, stroke, label, font, color) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  if (label !== undefined && label !== null) {
    ctx.fillStyle = color || '#f3ead2';
    ctx.font = font || `12px ${FONT_BODY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w / 2, y + h / 2);
  }
  return { x, y, w, h };
}
export function keyPill(ctx, x, y, key, label, w) {
  const h = 26;
  ctx.fillStyle = 'rgba(8,6,12,0.72)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 7);
  ctx.fill();
  ctx.strokeStyle = '#e8c574';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  const ks = 18;
  ctx.fillStyle = '#e8c574';
  ctx.beginPath();
  ctx.roundRect(x + 4, y + 4, ks, ks, 3);
  ctx.fill();
  ctx.fillStyle = '#241d18';
  ctx.font = `bold 11px ${FONT_NUM}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(key, x + 4 + ks / 2, y + h / 2);
  const innerLeft = x + 4 + ks + 4;
  const labelCx = innerLeft + (w - (innerLeft - x)) / 2;
  ctx.fillStyle = '#f3ead2';
  ctx.font = `12px ${FONT_BODY}`;
  ctx.fillText(label, labelCx, y + h / 2);
  return { x, y, w, h };
}
export function textCentered(ctx, text, x, y, font, color) {
  ctx.fillStyle = color || '#f3ead2';
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}
