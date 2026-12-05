// Whether the camera boot intro plays on this page load, decided once before
// the first render so the hero can time its entrance to the shutter opening.
const SEEN_KEY = "videon-intro-seen";

// Must match the CSS timeline in components/BootIntro.css.
export const INTRO_COUNT_MS = 1350; // 3 · 2 · 1, 450 ms each
export const INTRO_OPEN_MS = 650; // flash + shutter opening

function shouldPlay() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    if (sessionStorage.getItem(SEEN_KEY)) return false;
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // No storage: play it, it is short.
  }
  return true;
}

export const INTRO_PLAYS = shouldPlay();
export const INTRO_DELAY_S = INTRO_PLAYS ? INTRO_COUNT_MS / 1000 : 0;
