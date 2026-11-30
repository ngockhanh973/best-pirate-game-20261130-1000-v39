// Keyboard input: one listener, every key routed through applyKeys.applyKey.
// The status line is announced for screen readers and shown in the corner.
import { applyKey } from './applyKeys.js';
import { playBlip } from './audio.js';

export function attachInput(voyage, statusLine, redraw) {
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') return;
    const message = applyKey(voyage, event.key);
    if (message !== '') {
      statusLine.textContent = message;
      if (event.key === ' ' || event.key === 'Enter') playBlip();
      redraw();
    }
    if ([' ', 'ArrowUp', 'ArrowDown'].includes(event.key)) event.preventDefault();
  });
}
