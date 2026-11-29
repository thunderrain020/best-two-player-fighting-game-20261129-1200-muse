// Sprawled knockdown / KO pose: an articulated body lying on the ground —
// bent limbs, fallen cloak or sash, head turned aside — plus the dropped
// hat or weapon beside them. Drawn in fighter-body.js local space (feet at
// 0,0 before the caller scales), lying head-first to the left.
const INK = '#0d0a10';
function seg(ctx, x1, y1, x2, y2, w, color) {
  ctx.strokeStyle = INK; ctx.lineWidth = w + 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.strokeStyle = color; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
export function drawKO(ctx, f, t) {
  const d = f.def;
  const w = 34 * (d.wide || 1);
  // Fallen sash / cloak draped on the ground behind the body.
  if (f.def.id === 'kaelen' || f.def.id === 'vespera') {
    ctx.fillStyle = d.cloth; ctx.globalAlpha = 0.9;
    ctx.beginPath(); ctx.ellipse(-84, -8, 30, 7, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  }
  // Legs: bent, one knee up, one stretched out.
  seg(ctx, 6, -14, 34, -26, 11, '#241d18');
  seg(ctx, 34, -26, 58, -8, 9, '#241d18');
  seg(ctx, 6, -14, 26, -6, 11, '#2e241c');
  seg(ctx, 26, -6, 44, -2, 9, '#2e241c');
  ctx.fillStyle = '#1a140f';
  ctx.beginPath(); ctx.ellipse(60, -6, 11, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(46, -1, 11, 5, 0, 0, Math.PI * 2); ctx.fill();
  // Torso lying flat, head turned aside.
  ctx.fillStyle = d.cloth;
  ctx.beginPath(); ctx.roundRect(-58, -26, 66, 26, 10); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = d.accent; ctx.fillRect(-52, -14, 54, 6);
  // Arms: one flung out, one folded across the chest.
  seg(ctx, -50, -18, -72, -30, 9, d.skin);
  seg(ctx, -72, -30, -86, -22, 8, d.skin);
  seg(ctx, -46, -12, -30, -22, 9, d.skin);
  seg(ctx, -30, -22, -22, -14, 8, d.skin);
  // Head, face up, eyes closed.
  ctx.fillStyle = d.skin;
  ctx.beginPath(); ctx.arc(-66, -18, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = '#141210'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-62, -20); ctx.lineTo(-58, -20); ctx.stroke();
  // Dropped headgear / weapon beside the body.
  ctx.fillStyle = d.accent;
  if (f.def.id === 'sora') {
    ctx.save(); ctx.translate(-92, -6); ctx.rotate(0.5);
    ctx.fillRect(-12, -4, 24, 7); ctx.restore();
  } else if (f.def.id === 'kaelen') {
    ctx.strokeStyle = d.accent; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-92, -4);
    ctx.quadraticCurveTo(-78, -14 + Math.sin(t * 2) * 3, -64, -6); ctx.stroke();
  } else if (f.def.id === 'bram') {
    ctx.fillStyle = '#5a6a72';
    ctx.beginPath(); ctx.roundRect(-98, -14, 24, 18, 5); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  } else if (f.def.id === 'meiling') {
    ctx.fillStyle = '#f2c94c'; ctx.fillRect(-96, -14, 9, 15);
  } else if (f.def.id === 'vespera') {
    ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.arc(-92, -8, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  } else if (f.def.id === 'taro') {
    ctx.fillStyle = '#c9a227';
    ctx.beginPath(); ctx.moveTo(-104, -6); ctx.lineTo(-80, -6); ctx.lineTo(-92, -16); ctx.closePath(); ctx.fill();
  }
  // Rim light along the torso's upper edge.
  ctx.strokeStyle = d.accent; ctx.globalAlpha = 0.55; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(-56, -25); ctx.lineTo(6, -25); ctx.stroke();
  ctx.globalAlpha = 1;
}
