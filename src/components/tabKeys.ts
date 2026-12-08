import type { KeyboardEvent } from 'react';

/** WAI-ARIA tabs keyboard model: arrow keys, Home and End move between tabs (roving tabindex); selection follows focus. */
export function tabKeys(n: number, i: number, set: (k: number) => void) {
  return (e: KeyboardEvent<HTMLElement>) => {
    let k = -1;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') k = (i + 1) % n;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') k = (i - 1 + n) % n;
    else if (e.key === 'Home') k = 0;
    else if (e.key === 'End') k = n - 1;
    if (k < 0) return;
    e.preventDefault();
    set(k);
    e.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]')[k]?.focus();
  };
}
