// 18 relics / talismans in 3 named sets. mods are applied to the fighter:
// dmg (damage multiplier add), speed (walk multiplier add), hp (max HP add),
// heat (heat gain multiplier add), guard (chip taken multiplier), armor
// (damage taken multiplier, negative is better), cancel (chain window frames).
export const RELICS = [
  { id: 'anvil-plate', name: 'Anvil Plate', set: 'ironwright', rarity: 'Common', desc: '+80 max HP.', mods: { hp: 80 } },
  { id: 'guard-chain', name: 'Guard Chain', set: 'ironwright', rarity: 'Common', desc: 'Chip damage halved.', mods: { guard: -0.5 } },
  { id: 'heavy-maul', name: 'Heavy Maul', set: 'ironwright', rarity: 'Rare', desc: '+12% heavy damage.', mods: { dmg: 0.12 } },
  { id: 'iron-skin', name: 'Iron Skin', set: 'ironwright', rarity: 'Rare', desc: 'Take 8% less damage.', mods: { armor: -0.08 } },
  { id: 'forge-heart', name: 'Forge Heart', set: 'ironwright', rarity: 'Mythic', desc: '+15% damage, +120 HP.', mods: { dmg: 0.15, hp: 120 } },
  { id: 'guild-seal', name: 'Guild Seal', set: 'ironwright', rarity: 'Mythic', desc: 'Guard breaks never stagger you.', mods: { armor: -0.05, guard: -0.5 } },
  { id: 'silk-slippers', name: 'Silk Slippers', set: 'silkwind', rarity: 'Common', desc: '+8% walk speed.', mods: { speed: 0.08 } },
  { id: 'wind-charm', name: 'Wind Charm', set: 'silkwind', rarity: 'Common', desc: '+2 chain window frames.', mods: { cancel: 2 } },
  { id: 'dancer-sash', name: 'Dancer Sash', set: 'silkwind', rarity: 'Rare', desc: '+14% walk speed.', mods: { speed: 0.14 } },
  { id: 'feather-step', name: 'Feather Step', set: 'silkwind', rarity: 'Rare', desc: 'Dash recovers 4 frames sooner.', mods: { speed: 0.1, cancel: 2 } },
  { id: 'storm-ribbon', name: 'Storm Ribbon', set: 'silkwind', rarity: 'Mythic', desc: '+20% speed, +3 chain frames.', mods: { speed: 0.2, cancel: 3 } },
  { id: 'moon-tread', name: 'Moon Tread', set: 'silkwind', rarity: 'Mythic', desc: 'Air moves gain +20% damage.', mods: { dmg: 0.1, speed: 0.1 } },
  { id: 'ember-coal', name: 'Ember Coal', set: 'emberheart', rarity: 'Common', desc: '+20% Heat gain.', mods: { heat: 0.2 } },
  { id: 'spark-flint', name: 'Spark Flint', set: 'emberheart', rarity: 'Common', desc: 'Counter hits deal +25 damage.', mods: { dmg: 0.06 } },
  { id: 'blaze-ember', name: 'Blaze Ember', set: 'emberheart', rarity: 'Rare', desc: '+35% Heat gain.', mods: { heat: 0.35 } },
  { id: 'counter-charm', name: 'Counter Charm', set: 'emberheart', rarity: 'Rare', desc: '+10% damage, +15% Heat.', mods: { dmg: 0.1, heat: 0.15 } },
  { id: 'inferno-core', name: 'Inferno Core', set: 'emberheart', rarity: 'Mythic', desc: 'Heat Burst costs half. +20% damage.', mods: { dmg: 0.2, heat: 0.5 } },
  { id: 'phoenix-ash', name: 'Phoenix Ash', set: 'emberheart', rarity: 'Mythic', desc: 'Once per match, survive a KO at 1 HP.', mods: { hp: 60, armor: -0.06 } },
];
export const RELIC_BY_ID = Object.fromEntries(RELICS.map((r) => [r.id, r]));
export function applyRelicMods(base, relics) {
  const m = { dmg: 0, speed: 0, hp: 0, heat: 0, guard: 0, armor: 0, cancel: 0 };
  for (const r of relics) {
    for (const k of Object.keys(m)) if (r.mods[k]) m[k] += r.mods[k];
  }
  return {
    dmgMul: 1 + m.dmg,
    speedMul: 1 + m.speed,
    hpAdd: m.hp,
    heatMul: 1 + m.heat,
    chipMul: Math.max(0.1, 1 + m.guard),
    takenMul: Math.max(0.7, 1 + m.armor),
    cancelAdd: m.cancel,
  };
}
