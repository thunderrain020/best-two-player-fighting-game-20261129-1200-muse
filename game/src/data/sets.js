// 3 named relic sets with live 2+ piece set bonuses.
export const SETS = [
  {
    id: 'ironwright', name: 'Ironwright Guild', color: '#e8c574',
    focus: 'Guard, armor and heavy strikes',
    bonus2: '2 pieces: +60 max HP, chip damage halved.',
    bonus3: '3+ pieces: heavy attacks gain +10% damage and armor on startup.',
  },
  {
    id: 'silkwind', name: 'Silkwind Footwork', color: '#4f7df3',
    focus: 'Speed, dash and cancels',
    bonus2: '2 pieces: +10% walk speed, +2 chain frames.',
    bonus3: '3+ pieces: dashes cost no recovery; air dash once per jump.',
  },
  {
    id: 'emberheart', name: 'Emberheart Fury', color: '#e64848',
    focus: 'Heat, counters and damage',
    bonus2: '2 pieces: +25% Heat gain.',
    bonus3: '3+ pieces: counters deal +40 damage and grant a full Heat tier.',
  },
];
export const SET_BY_ID = Object.fromEntries(SETS.map((s) => [s.id, s]));
export function setCounts(relics) {
  const counts = {};
  for (const r of relics) counts[r.set] = (counts[r.set] || 0) + 1;
  return counts;
}
export function setBonusText(relics) {
  const counts = setCounts(relics);
  const lines = [];
  for (const s of SETS) {
    const n = counts[s.id] || 0;
    if (n >= 2) lines.push(`${s.name} x${n}: ${n >= 3 ? s.bonus3 : s.bonus2}`);
  }
  return lines;
}
