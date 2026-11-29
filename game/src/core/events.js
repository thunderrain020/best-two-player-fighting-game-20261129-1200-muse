// Tiny event bus for screen-reader announcements and match events. The loop
// pushes events; main.js announces them on the #status line.
export function emit(state, type, message) {
  state.events.push({ type, message, frame: state.frame });
  if (state.events.length > 24) state.events.shift();
}
export function drainEvents(state) {
  const out = state.events.slice();
  state.events.length = 0;
  return out;
}
