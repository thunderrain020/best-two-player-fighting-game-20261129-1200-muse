// Keyboard (two players, one keyboard) + mouse. Held keys give a steering
// intent; one-shot presses (confirm, pause, back) are queued as actions and
// taken once, so a press between frames is never lost or counted twice.
// Buttons registered by the overlays each frame are hit-tested on click.
export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_BACK = 4;

const P1_KEYS = {
  up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD',
  light: 'KeyF', heavy: 'KeyG', special: 'KeyH', guard: 'KeyT', dash: 'KeyR',
};
const P2_KEYS = {
  up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight',
  light: 'KeyJ', heavy: 'KeyK', special: 'KeyL', guard: 'KeyU', dash: 'KeyO',
};
const P2_ALT = { light: 'Numpad1', heavy: 'Numpad2', special: 'Numpad3', guard: 'Numpad4', dash: 'Numpad5' };

export function createInput(canvas) {
  const held = new Set();
  const pressed = new Set();
  let actions = 0;
  const mouse = { x: 0, y: 0, clicked: false, down: false };
  let buttons = [];
  window.addEventListener('keydown', (event) => {
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.code)) event.preventDefault();
    if (!event.repeat) {
      pressed.add(event.code);
      if (['Space', 'Enter'].includes(event.code)) actions |= ACTION_CONFIRM;
      if (['Escape', 'KeyP'].includes(event.code)) actions |= ACTION_PAUSE;
      if (event.code === 'Backspace') actions |= ACTION_BACK;
    }
    held.add(event.code);
  });
  window.addEventListener('keyup', (event) => held.delete(event.code));
  canvas.addEventListener('mousemove', (event) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = (event.clientX - r.left) * (canvas.width / r.width);
    mouse.y = (event.clientY - r.top) * (canvas.height / r.height);
  });
  canvas.addEventListener('mousedown', (event) => {
    mouse.down = true;
    mouse.clicked = true;
    const r = canvas.getBoundingClientRect();
    mouse.x = (event.clientX - r.left) * (canvas.width / r.width);
    mouse.y = (event.clientY - r.top) * (canvas.height / r.height);
  });
  window.addEventListener('mouseup', () => { mouse.down = false; });
  return {
    held, pressed, mouse,
    takeActions() { const a = actions; actions = 0; return a; },
    endFrame() { pressed.clear(); mouse.clicked = false; },
    registerButtons(list) { buttons = list; },
    clickButton() {
      if (!mouse.clicked) return null;
      for (const b of buttons) {
        if (mouse.x >= b.x && mouse.x <= b.x + b.w && mouse.y >= b.y && mouse.y <= b.y + b.h) return b.action;
      }
      return null;
    },
  };
}

function keyIntent(input, keys, alt) {
  const has = (c) => input.held.has(c) || (alt && input.held.has(alt[c]));
  const hit = (c) => input.pressed.has(c) || (alt && input.pressed.has(alt[c]));
  const dir = (has(keys.right) ? 1 : 0) - (has(keys.left) ? 1 : 0);
  return {
    dir, jump: hit(keys.up), crouch: has(keys.down),
    guard: has(keys.guard), light: hit(keys.light), heavy: hit(keys.heavy),
    special: hit(keys.special), throw: hit(keys.guard) && hit(keys.light),
    dash: hit(keys.dash), heat: hit(keys.dash) && hit(keys.special),
    super: hit(keys.special) && hit(keys.heavy),
  };
}
export function intentP1(input) { return keyIntent(input, P1_KEYS, null); }
export function intentP2(input) { return keyIntent(input, P2_KEYS, P2_ALT); }
