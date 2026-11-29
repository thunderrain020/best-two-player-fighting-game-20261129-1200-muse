// 18 feats / achievements. Each has a check key; systems/goals.js evaluates
// the key against live match stats and unlocks the feat once, ever.
export const FEATS = [
  { id: 'first-blood', name: 'First Blood', desc: 'Win your first round.' },
  { id: 'clean-sweep', name: 'Clean Sweep', desc: 'Win a match 2-0.' },
  { id: 'combo-5', name: 'Five-Hit String', desc: 'Land a 5-hit combo.' },
  { id: 'combo-8', name: 'Eight-Hit Storm', desc: 'Land an 8-hit combo.' },
  { id: 'just-guard', name: 'Just Guard', desc: 'Just-guard an attack.' },
  { id: 'just-guard-3', name: 'Iron Wall', desc: 'Just-guard 3 times in one match.' },
  { id: 'punish', name: 'Punish', desc: 'Punish an unsafe heavy.' },
  { id: 'punish-3', name: 'Punish Artist', desc: 'Punish 3 times in one match.' },
  { id: 'comeback', name: 'Comeback', desc: 'Win a round from under 20% HP.' },
  { id: 'perfect', name: 'Perfect Round', desc: 'Win a round without taking damage.' },
  { id: 'super-finish', name: 'Super Finish', desc: 'End a round with a Super Art.' },
  { id: 'heat-burst', name: 'Heat Burst', desc: 'Spend a full Heat tier.' },
  { id: 'throw-tech', name: 'Throw Tech', desc: 'Tech a throw.' },
  { id: 'boss-slayer', name: 'Boss Slayer', desc: 'Beat a boss event.' },
  { id: 'arcade-clear', name: 'Lantern Champion', desc: 'Clear the 6-stage Arcade ladder.' },
  { id: 'endless-5', name: 'Endless Five', desc: 'Reach wave 5 in Endless Gauntlet.' },
  { id: 'all-fighters', name: 'Full Roster', desc: 'Win a match with every fighter.' },
  { id: 'all-arenas', name: 'World Traveler', desc: 'Fight in all 6 arenas.' },
];
export const FEAT_BY_ID = Object.fromEntries(FEATS.map((f) => [f.id, f]));
