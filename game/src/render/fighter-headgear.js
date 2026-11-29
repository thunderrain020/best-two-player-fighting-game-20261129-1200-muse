// Per-fighter headgear, drawn over the head in fighter-body.js local space.
// Each one is part of the silhouette: welder-hat, hood, headband, talisman,
// horned cowl, bamboo hat. Animated talisman sways with time t.
const INK = '#0d0a10';
export function headgear(ctx, f, t) {
  const d = f.def;
  if (d.gear === 'welder-hat') {
    ctx.fillStyle = '#c97b2e'; ctx.beginPath(); ctx.roundRect(-15, -142, 32, 8, 3); ctx.fill();
    ctx.fillStyle = '#8a5a24'; ctx.fillRect(-9, -154, 19, 14);
    ctx.fillStyle = '#7fe3ff'; ctx.fillRect(-7, -150, 13, 5);
  } else if (d.gear === 'hood') {
    ctx.fillStyle = d.cloth;
    ctx.beginPath(); ctx.arc(2, -124, 17, Math.PI * 0.85, Math.PI * 2.1); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  } else if (d.gear === 'apron') {
    ctx.fillStyle = '#3a2a1a'; ctx.fillRect(-12, -140, 25, 7);
    ctx.fillStyle = d.hair; ctx.beginPath(); ctx.arc(4, -132, 12, Math.PI, 0); ctx.fill();
    // Horned brass pauldron on both shoulders.
    ctx.fillStyle = '#c9962e';
    ctx.beginPath(); ctx.moveTo(-30, -106); ctx.lineTo(-36, -122); ctx.lineTo(-20, -110); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(30, -106); ctx.lineTo(36, -122); ctx.lineTo(20, -110); ctx.closePath(); ctx.fill();
  } else if (d.gear === 'talisman') {
    ctx.fillStyle = d.hair; ctx.beginPath(); ctx.arc(4, -131, 11, Math.PI, 0); ctx.fill();
    // Tall topknot + gold hairpin.
    ctx.beginPath(); ctx.arc(4, -143, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#f2c94c'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-2, -146); ctx.lineTo(12, -150); ctx.stroke();
    ctx.fillStyle = '#f2c94c';
    ctx.save(); ctx.translate(16, -128 + Math.sin(t * 2) * 2); ctx.rotate(0.15);
    ctx.fillRect(-4, -8, 9, 16);
    ctx.fillStyle = '#b3272e'; ctx.font = 'bold 9px Georgia, serif'; ctx.fillText('封', -3, 4);
    ctx.restore();
  } else if (d.gear === 'cloak') {
    ctx.fillStyle = d.cloth;
    ctx.beginPath(); ctx.moveTo(-13, -142); ctx.lineTo(17, -142); ctx.lineTo(12, -110); ctx.lineTo(-13, -116); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    // Silver veil over the face.
    ctx.fillStyle = 'rgba(207,212,222,0.5)';
    ctx.beginPath(); ctx.moveTo(-2, -136); ctx.lineTo(16, -136); ctx.lineTo(14, -112); ctx.lineTo(-2, -114); ctx.closePath(); ctx.fill();
    ctx.fillStyle = d.accent;
    ctx.beginPath(); ctx.moveTo(-10, -142); ctx.lineTo(-16, -152); ctx.lineTo(-4, -144); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(12, -142); ctx.lineTo(18, -152); ctx.lineTo(8, -143); ctx.closePath(); ctx.fill();
  } else if (d.gear === 'bamboo-hat') {
    ctx.fillStyle = '#c9a227';
    ctx.beginPath(); ctx.moveTo(-24, -133); ctx.lineTo(26, -133); ctx.lineTo(3, -150); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
}
