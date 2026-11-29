// Prop placement per arena: deterministic from the match seed, so the same
// seed always stages the same arena. Each prop is {kind, x, y, s, layer}
// where layer 0 is behind the fighters and 1 is foreground framing.
import { range, int } from '../core/rng.js';
export function layoutProps(arena, rng) {
  const props = [];
  const kinds = arena.props;
  for (let i = 0; i < kinds.length; i += 1) {
    const kind = kinds[i];
    const n = kind === 'lantern' ? 4 : kind === 'banner' ? 3 : 2;
    for (let j = 0; j < n; j += 1) {
      const layer = kind === 'crate' || kind === 'barrel' || kind === 'anvil' || kind === 'table' || kind === 'basin' ? 1 : 0;
      props.push({
        kind, layer,
        x: range(rng, 40, 1240),
        y: layer === 1 ? 612 : kind === 'barge' ? 470 : range(rng, 90, 320),
        s: range(rng, 0.7, 1.3),
        hue: int(rng, 0, 3),
        phase: range(rng, 0, Math.PI * 2),
      });
    }
  }
  // Keep the centre fighting lane clear of foreground props.
  return props.filter((p) => p.layer === 0 || p.x < 300 || p.x > 980);
}
