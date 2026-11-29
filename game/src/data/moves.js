// 20 moves with distinct reach, recovery and frame advantage. Frame data is
// in 60 Hz frames: startup / active / recovery. type: mid hits standing or
// crouching guard, low is blocked crouching only, overhead beats crouch guard.
export const MOVES = {
  LP:    { name: 'Quick Jab',    startup: 4,  active: 2, recovery: 7,  reach: 62,  dmg: 32,  hs: 3, hstun: 11, bstun: 8,  type: 'mid',      kd: false, chain: 'HP' },
  '2LP':  { name: 'Crouch Jab',  startup: 5,  active: 2, recovery: 8,  reach: 58,  dmg: 28,  hs: 3, hstun: 11, bstun: 8,  type: 'low',      kd: false, chain: '2HP' },
  HP:    { name: 'Heavy Blow',   startup: 10, active: 3, recovery: 16, reach: 88,  dmg: 78,  hs: 6, hstun: 17, bstun: 14, type: 'mid',      kd: false, chain: 'SP1' },
  '2HP':  { name: 'Sweep',       startup: 11, active: 3, recovery: 19, reach: 92,  dmg: 70,  hs: 6, hstun: 20, bstun: 15, type: 'low',      kd: true,  chain: null },
  '6HP':  { name: 'Overhead',    startup: 14, active: 3, recovery: 15, reach: 80,  dmg: 66,  hs: 5, hstun: 16, bstun: 13, type: 'overhead', kd: false, chain: null },
  jLP:   { name: 'Air Jab',      startup: 5,  active: 4, recovery: 6,  reach: 60,  dmg: 30,  hs: 3, hstun: 11, bstun: 8,  type: 'mid',      kd: false, air: true, chain: 'jHP' },
  jHP:   { name: 'Jump-In',      startup: 9,  active: 4, recovery: 8,  reach: 84,  dmg: 74,  hs: 6, hstun: 17, bstun: 14, type: 'mid',      kd: false, air: true, chain: null },
  THROW: { name: 'Throw',        startup: 7,  active: 2, recovery: 14, reach: 56,  dmg: 110, hs: 7, hstun: 0,  bstun: 0,  type: 'throw',    kd: true,  chain: null },
  SP1:   { name: 'Signature',    startup: 12, active: 3, recovery: 18, reach: 120, dmg: 82,  hs: 6, hstun: 18, bstun: 15, type: 'mid',      kd: false, chain: null },
  SP2:   { name: 'Rising Strike',startup: 8,  active: 4, recovery: 20, reach: 74,  dmg: 88,  hs: 6, hstun: 19, bstun: 15, type: 'mid',      kd: false, chain: null },
  SP3:   { name: 'Mix-Up',       startup: 16, active: 3, recovery: 18, reach: 96,  dmg: 92,  hs: 7, hstun: 20, bstun: 16, type: 'mid',      kd: false, chain: null },
  jSP:   { name: 'Air Special',  startup: 10, active: 4, recovery: 10, reach: 88,  dmg: 80,  hs: 6, hstun: 18, bstun: 14, type: 'mid',      kd: false, air: true, chain: null },
  HEAT:  { name: 'Heat Burst',   startup: 6,  active: 6, recovery: 12, reach: 130, dmg: 60,  hs: 8, hstun: 22, bstun: 18, type: 'mid',      kd: false, chain: null },
  SUPER: { name: 'Super Art',    startup: 9,  active: 8, recovery: 24, reach: 170, dmg: 210, hs: 9, hstun: 26, bstun: 20, type: 'mid',      kd: true,  chain: null },
  DASHF: { name: 'Dash Forward', startup: 0,  active: 0, recovery: 0,  reach: 0,   dmg: 0,   hs: 0, hstun: 0,  bstun: 0,  type: 'move',     kd: false, chain: null },
  DASHB: { name: 'Backstep',     startup: 0,  active: 0, recovery: 0,  reach: 0,   dmg: 0,   hs: 0, hstun: 0,  bstun: 0,  type: 'move',     kd: false, chain: null },
  GUARD: { name: 'Guard',        startup: 0,  active: 0, recovery: 0,  reach: 0,   dmg: 0,   hs: 0, hstun: 0,  bstun: 0,  type: 'guard',    kd: false, chain: null },
  PARRY: { name: 'Just Guard',   startup: 0,  active: 4, recovery: 0,  reach: 0,   dmg: 0,   hs: 0, hstun: 0,  bstun: 0,  type: 'parry',    kd: false, chain: null },
  CHAIN1:{ name: 'LP > HP > SP1',startup: 4,  active: 2, recovery: 7,  reach: 62,  dmg: 32,  hs: 3, hstun: 11, bstun: 8,  type: 'mid',      kd: false, chain: 'HP' },
  CHAIN2:{ name: '2LP > 2HP',    startup: 5,  active: 2, recovery: 8,  reach: 58,  dmg: 28,  hs: 3, hstun: 11, bstun: 8,  type: 'low',      kd: false, chain: '2HP' },
};
// Per-fighter tuning of the three signature specials and the super: reach,
// damage and flavour name. Everything else comes from the universal table.
export const SPECIALS = {
  sora:    { HP: { name: 'Wrench Cleave', reach: 118 }, SP1: { name: 'Steam Vent', reach: 118, dmg: 84 }, SP2: { name: 'Rising Anvil', reach: 76, dmg: 92 }, SP3: { name: 'Forge Rush', reach: 110, dmg: 96 }, SUPER: { name: 'Molten Verdict', reach: 175, dmg: 215 } },
  kaelen:  { SP1: { name: 'Ribbon Dart', reach: 150, dmg: 70 }, SP2: { name: 'Silk Spiral', reach: 70, dmg: 86 }, SP3: { name: 'Sash Snare', reach: 92, dmg: 88 }, SUPER: { name: 'Thousand Threads', reach: 160, dmg: 200 } },
  bram:    { SP1: { name: 'Stone Fist', reach: 96, dmg: 100 }, SP2: { name: 'Quarry Upper', reach: 72, dmg: 104 }, SP3: { name: 'Iron Clasp', reach: 58, dmg: 130 }, SUPER: { name: 'Mountain Fall', reach: 150, dmg: 240 } },
  meiling: { SP1: { name: 'Ember Trap', reach: 142, dmg: 76, proj: true }, SP2: { name: 'Censer Arc', reach: 88, dmg: 84 }, SP3: { name: 'Talisman Bind', reach: 100, dmg: 90 }, SUPER: { name: 'Kiln Bloom', reach: 168, dmg: 208 } },
  vespera: { SP1: { name: 'Long Bell Thrust', reach: 232, dmg: 78, proj: true }, SP2: { name: 'Chime Rise', reach: 80, dmg: 88 }, SP3: { name: 'Peal Sweep', reach: 128, dmg: 92 }, SUPER: { name: 'Midnight Peal', reach: 185, dmg: 212 } },
  taro:    { SP1: { name: 'Lantern Toss', reach: 140, dmg: 72, proj: true }, SP2: { name: 'Flame Vault', reach: 74, dmg: 90 }, SP3: { name: 'Ember Cross', reach: 104, dmg: 88 }, SUPER: { name: 'Festival Blaze', reach: 170, dmg: 206 } },
};
export function moveFor(fighterId, moveId) {
  const base = MOVES[moveId];
  if (!base) return null;
  const tune = (SPECIALS[fighterId] || {})[moveId];
  return tune ? { ...base, ...tune } : base;
}
export const MOVE_IDS = Object.keys(MOVES);
