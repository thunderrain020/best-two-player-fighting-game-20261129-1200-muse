// Per-fighter costume silhouettes, drawn over the torso in fighter-body.js:
// Sora's crimson coat, Kaelen's sash, Bram's apron, Yan-Mei's wide-sleeve
// robe, Vespera's bell cloak, Taro's amber haori. 3.5px ink outlines.
const INK = '#0d0a10';
export function costume(ctx, f, t, w) {
  const d = f.def, x0 = -w / 2, x1 = w / 2;
  ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
  if (f.def.id === 'sora') {
    ctx.fillStyle = d.cloth;
    ctx.beginPath(); ctx.moveTo(x0, -58); ctx.lineTo(x1 + 4, -58); ctx.lineTo(x1 + 10, -18); ctx.lineTo(x0 - 8, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = d.accent;
    ctx.beginPath(); ctx.arc(6, -96, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(6, -84, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (f.def.id === 'kaelen') {
    const wv = Math.sin(t * 3) * 7;
    ctx.strokeStyle = d.accent; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-6, -62);
    ctx.quadraticCurveTo(-34, -52 + wv, -52, -38 + wv * 1.6); ctx.stroke();
  } else if (f.def.id === 'bram') {
    ctx.fillStyle = '#3a2a1a';
    ctx.beginPath(); ctx.roundRect(x0 + 3, -108, w - 6, 66, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = d.accent;
    ctx.beginPath(); ctx.arc(x0 + 4, -102, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x1 - 4, -102, 7, 0, Math.PI * 2); ctx.fill();
  } else if (f.def.id === 'meiling') {
    ctx.fillStyle = d.cloth;
    ctx.beginPath(); ctx.moveTo(x0, -58); ctx.lineTo(x1, -58); ctx.lineTo(x1 + 7, -4); ctx.lineTo(x0 - 7, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f2c94c';
    ctx.save(); ctx.translate(-20, -96 + Math.sin(t * 2.4) * 3); ctx.rotate(-0.2);
    ctx.fillRect(-3, -7, 7, 14); ctx.restore();
  } else if (f.def.id === 'vespera') {
    ctx.fillStyle = d.cloth;
    ctx.beginPath(); ctx.moveTo(x0 - 2, -110); ctx.lineTo(x1 + 2, -110); ctx.lineTo(x1 + 12, 0); ctx.lineTo(x0 - 12, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (f.def.id === 'taro') {
    ctx.fillStyle = d.cloth;
    ctx.beginPath(); ctx.moveTo(x0 - 2, -108); ctx.lineTo(x1 + 2, -108); ctx.lineTo(x1 + 11, -28); ctx.lineTo(x0 - 11, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = d.accent;
    ctx.beginPath(); ctx.moveTo(-3, -106); ctx.lineTo(7, -106); ctx.lineTo(9, -34); ctx.lineTo(-5, -34); ctx.closePath(); ctx.fill();
  }
}
