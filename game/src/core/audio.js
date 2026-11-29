// Procedural Web Audio SFX: no audio files, everything synthesized. The
// context is created lazily on the first user gesture (autoplay policy).
let ctx = null;
function ac() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
  } catch { ctx = null; }
  return ctx;
}
function tone(freq, dur, type, gain, slide) {
  const c = ac();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type || 'square';
  o.frequency.setValueAtTime(freq, c.currentTime);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, slide), c.currentTime + dur);
  g.gain.setValueAtTime(gain || 0.08, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
  o.connect(g).connect(c.destination);
  o.start();
  o.stop(c.currentTime + dur);
}
function noise(dur, gain, low) {
  const c = ac();
  if (!c) return;
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i += 1) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = low || 2400;
  const g = c.createGain();
  g.gain.value = gain || 0.12;
  src.connect(f).connect(g).connect(c.destination);
  src.start();
}
export const sfx = {
  unlock() { ac(); },
  hit(light) { noise(0.09, light ? 0.1 : 0.18, light ? 3200 : 1600); tone(light ? 220 : 140, 0.08, 'square', 0.06, 60); },
  block() { tone(520, 0.06, 'triangle', 0.07, 300); noise(0.05, 0.06, 5000); },
  whiff() { noise(0.06, 0.04, 1200); },
  jump() { tone(300, 0.1, 'sine', 0.05, 520); },
  ko() { tone(90, 0.5, 'sawtooth', 0.14, 40); noise(0.4, 0.2, 900); },
  select() { tone(660, 0.07, 'triangle', 0.07); },
  draft() { tone(520, 0.09, 'triangle', 0.08, 880); tone(780, 0.12, 'triangle', 0.06, 1170); },
  fanfare() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.22, 'triangle', 0.09), i * 90)); },
};
