// Prop placement per arena: deterministic from the match seed, so the same
// seed always stages the same arena. Each prop is {kind, x, y, s, layer}
// where layer 0 is behind the fighters and 1 is foreground framing.
// Everything is grounded on the floor (y = 612) or the horizon waterline
// (y = 470 for distant ships and pagodas); tall posts and poles stay out of
// the centre fighting lane (x 380-900) so the fighters stay unobstructed.
import { FIELD } from '../core/config.js';
import { range, int } from '../core/rng.js';
const GY = FIELD.groundY;
export function layoutProps(arena, rng) {
  const props = [];
  const kinds = arena.props;
  for (let i = 0; i < kinds.length; i += 1) {
    const kind = kinds[i];
    const n = kind === 'lantern' ? 4 : kind === 'banner' ? 3 : 2;
    for (let j = 0; j < n; j += 1) {
      const layer = kind === 'crate' || kind === 'barrel' || kind === 'anvil' || kind === 'table' || kind === 'basin' || kind === 'rope' ? 1 : 0;
      const tall = kind === 'lantern' || kind === 'banner' || kind === 'chimney' || kind === 'shelf';
      // Barges and pagodas sit on the horizon waterline (y=470), inside the
      // combat band, so they get the edge treatment too — no prop inside
      // the centre lane (screen x 380-900, i.e. world x 420-860).
      const edge = tall || kind === 'barge' || kind === 'pagoda';
      let x = range(rng, 40, 1240);
      if (edge) x = range(rng, 0, 1) < 0.5 ? range(rng, 40, 320) : range(rng, 960, 1240);
      props.push({
        kind, layer,
        x,
        y: kind === 'barge' || kind === 'pagoda' ? 470 : GY,
        s: range(rng, 0.7, 1.3),
        hue: int(rng, 0, 3),
        phase: range(rng, 0, Math.PI * 2),
      });
    }
  }
  // Keep the centre fighting lane clear of foreground props.
  return props.filter((p) => p.layer === 0 || p.x < 300 || p.x > 980);
}
