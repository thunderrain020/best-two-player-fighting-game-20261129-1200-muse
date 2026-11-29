// 3 named boss events for Arcade / Endless: a powered-up fighter on a
// signature stage with extra HP and a special rule.
export const BOSSES = [
  {
    id: 'gilded-sentinel', name: 'Gilded Sentinel', fighterId: 'bram',
    arenaId: 'belltower', hpMul: 1.5,
    rule: 'Armored heavies: Bram\'s heavy attacks cannot be interrupted.',
    desc: 'A brass-plated guardian that never flinches on its heavy swings.',
  },
  {
    id: 'iron-trial', name: 'Bram\'s Iron Trial', fighterId: 'bram',
    arenaId: 'forge', hpMul: 1.35,
    rule: 'Iron Trial: throws deal double damage and cannot be teched.',
    desc: 'Bram at the forge, testing every challenger with iron grips.',
  },
  {
    id: 'midnight-bell', name: 'Vespera\'s Midnight Bell', fighterId: 'vespera',
    arenaId: 'jaderoof', hpMul: 1.5,
    rule: 'Midnight Bell: Vespera starts at full Heat and keeps it.',
    desc: 'The bell-ringer at full toll, Heat burning from the first frame.',
  },
];
export const BOSS_BY_ID = Object.fromEntries(BOSSES.map((b) => [b.id, b]));
