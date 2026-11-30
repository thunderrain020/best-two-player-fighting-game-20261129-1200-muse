// 6 original fighters. Each has a distinct silhouette, headgear, weapon,
// palette, walk speed, HP and signature specials. No commercial copying.
// arch: the fighting-game archetype shown on the match-up strip.
// stats: HP / SPD / RCH / PWR (1-10) shown on the match-up strip.
// scale: visual height multiplier — 154-unit local space x scale gives
// ~400 px apparent height at the 1.18x camera zoom (head-to-toe >=396 px,
// >=55% of the 720p frame). height matches the visual height so hurtboxes
// cover the sculpted body. wide: torso width multiplier.
export const FIGHTERS = [
  {
    id: 'sora', name: 'Sora Vance', title: 'Brass Tinsmith',
    skin: '#e8b98a', cloth: '#b3272e', accent: '#e8c574', hair: '#3a2a1e',
    hp: 1000, walk: 300, jumpV: 980, height: 379, build: 'balanced',
    arch: 'BRAWLER', stats: { hp: 7, spd: 6, rch: 6, pwr: 7 },
    scale: 2.48, wide: 1.05,
    weapon: 'tonfa', gear: 'welder-hat',
    sp1: 'Steam Vent', sp2: 'Rising Anvil', sp3: 'Forge Rush',
    super: 'Molten Verdict',
    desc: 'Balanced mid-range brawler. Steam-vented wrench-tonfa, copper welding hat.',
  },
  {
    id: 'kaelen', name: 'Kaelen Oakhart', title: 'Silk Weaver',
    skin: '#f0d0b8', cloth: '#2c4fa0', accent: '#eef1f5', hair: '#1e2a4a',
    hp: 920, walk: 345, jumpV: 1020, height: 376, build: 'rushdown',
    arch: 'RUSHDOWN', stats: { hp: 5, spd: 9, rch: 7, pwr: 5 },
    scale: 2.46, wide: 0.92,
    weapon: 'ribbon', gear: 'hood',
    sp1: 'Ribbon Dart', sp2: 'Silk Spiral', sp3: 'Sash Snare',
    super: 'Thousand Threads',
    desc: 'Fast rushdown poke. Twin weighted ribbon-darts, flowing sash, hooded acrobat.',
  },
  {
    id: 'bram', name: 'Bram Thorne', title: 'Quarry Mason',
    skin: '#c98f5f', cloth: '#7a5a34', accent: '#5a6a72', hair: '#241a12',
    hp: 1150, walk: 255, jumpV: 880, height: 392, build: 'grappler',
    arch: 'GRAPPLER', stats: { hp: 10, spd: 3, rch: 4, pwr: 10 },
    scale: 2.56, wide: 1.4,
    weapon: 'gauntlet', gear: 'apron',
    sp1: 'Stone Fist', sp2: 'Quarry Upper', sp3: 'Iron Clasp',
    super: 'Mountain Fall',
    desc: 'Armored heavy grappler. Stone-strapped gauntlets, leather apron, command throw.',
  },
  {
    id: 'meiling', name: 'Yan-Mei Shen', title: 'Porcelain Alchemist',
    skin: '#f2d7bd', cloth: '#2e7d5b', accent: '#f2c94c', hair: '#141210',
    hp: 940, walk: 315, jumpV: 1000, height: 376, build: 'zoner',
    arch: 'ALCHEMIST', stats: { hp: 6, spd: 6, rch: 8, pwr: 6 },
    scale: 2.46, wide: 0.9,
    weapon: 'censer', gear: 'talisman',
    sp1: 'Ember Trap', sp2: 'Censer Arc', sp3: 'Talisman Bind',
    super: 'Kiln Bloom',
    desc: 'Spacing and ember traps. Twin brass censers, floating talisman cloak, layered scholar robes.',
  },
  {
    id: 'vespera', name: 'Vespera Ash', title: 'Bell-Ringer',
    skin: '#e5c4a8', cloth: '#5b2a52', accent: '#e8a94c', hair: '#2a1a2e',
    hp: 980, walk: 285, jumpV: 960, height: 383, build: 'zoner',
    arch: 'ZONER', stats: { hp: 6, spd: 5, rch: 10, pwr: 7 },
    scale: 2.5, wide: 1.0,
    weapon: 'bellpole', gear: 'cloak',
    sp1: 'Long Bell Thrust', sp2: 'Chime Rise', sp3: 'Peal Sweep',
    super: 'Midnight Peal',
    desc: 'Long-reach zoner. Chained bronze striker-bell polearm, tall cloaked sentinel.',
  },
  {
    id: 'taro', name: 'Taro Flint', title: 'Lantern-Keeper',
    skin: '#dcb98f', cloth: '#c93a2e', accent: '#ffb85c', hair: '#101010',
    hp: 900, walk: 360, jumpV: 1060, height: 376, build: 'mixup',
    arch: 'TRICKSTER', stats: { hp: 5, spd: 10, rch: 6, pwr: 6 },
    scale: 2.46, wide: 0.95,
    weapon: 'flail', gear: 'bamboo-hat',
    sp1: 'Lantern Toss', sp2: 'Flame Vault', sp3: 'Ember Cross',
    super: 'Festival Blaze',
    desc: 'Air-dash mix-ups. Bamboo hat, blazing oil-lantern flail, agile trickster.',
  },
];
export const FIGHTER_BY_ID = Object.fromEntries(FIGHTERS.map((f) => [f.id, f]));
export function fighterAt(i) {
  return FIGHTERS[((i % FIGHTERS.length) + FIGHTERS.length) % FIGHTERS.length];
}
