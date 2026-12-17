import { useSyncExternalStore } from 'react';

const STORAGE_KEY = `animations-enabled`;
const REDUCED_MOTION = `(prefers-reduced-motion: reduce)`;

const listeners = new Set<() => void>();
let choice: boolean | null | undefined;

// The visitor's explicit choice, or null when they haven't made one.
function getChoice(): boolean | null {
  if (choice === undefined) {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      choice = stored === null ? null : stored === `true`;
    } catch {
      // Storage blocked; follow the system setting.
      choice = null;
    }
  }
  return choice;
}

function getAnimationsEnabled(): boolean {
  return getChoice() ?? !window.matchMedia(REDUCED_MOTION).matches;
}

export function setAnimationsEnabled(next: boolean) {
  choice = next;
  try {
    localStorage.setItem(STORAGE_KEY, String(next));
  } catch {
    // Storage blocked; the choice lasts until the page reloads.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  listeners.add(listener);
  mq.addEventListener(`change`, listener);
  return () => {
    listeners.delete(listener);
    mq.removeEventListener(`change`, listener);
  };
}

/**
 * Whether looping/decorative animation should run: the visitor's saved choice,
 * otherwise their system reduced-motion setting. True during SSR/hydration.
 */
export function useAnimationsEnabled() {
  return useSyncExternalStore(subscribe, getAnimationsEnabled, () => true);
}
