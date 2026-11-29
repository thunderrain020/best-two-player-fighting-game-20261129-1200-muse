// 3-tier Heat / Momentum meter: EMBER (0-33) -> BLAZE (34-66) -> INFERNO
// (67-100). Heat is gained by attacking, blocking and taking hits. A full
// tier powers Heat Burst; two tiers power the Super Art.
import { HEAT_MAX } from '../core/config.js';
export function heatTier(f) {
  if (f.heat >= 67) return 3;
  if (f.heat >= 34) return 2;
  if (f.heat >= 1) return 1;
  return 0;
}
export function heatTierName(f) {
  return ['—', 'EMBER', 'BLAZE', 'INFERNO'][heatTier(f)];
}
export function addHeat(f, amount) {
  f.heat = Math.max(0, Math.min(HEAT_MAX, f.heat + amount * f.mods.heatMul));
}
export function canHeatBurst(f) {
  return f.heat >= 34;
}
export function canSuper(f) {
  return f.heat >= 67;
}
export function spendHeat(f, amount) {
  f.heat = Math.max(0, f.heat - amount);
}
