import { lazy, Suspense, useEffect, useState } from "react";
import { INTRO_PLAYS, INTRO_COUNT_MS, INTRO_OPEN_MS } from "../intro.js";

// The snow is decoration, so it never competes with the first paint: its code
// is a separate chunk, fetched once the page has loaded, the boot intro has
// opened and the browser is idle. Then the snow fades in and Santa flies.
const Winter = lazy(() => import("./Winter.jsx"));

const INTRO_END_MS = INTRO_PLAYS ? INTRO_COUNT_MS + INTRO_OPEN_MS : 0;

export default function WinterLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer = 0;
    let idle = 0;
    const go = () => setReady(true);
    const whenIdle = () => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(go, { timeout: 1200 });
      else timer = window.setTimeout(go, 200);
    };
    const afterLoad = () => {
      timer = window.setTimeout(whenIdle, Math.max(0, INTRO_END_MS - performance.now()));
    };

    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });

    return () => {
      window.removeEventListener("load", afterLoad);
      window.clearTimeout(timer);
      if (idle) window.cancelIdleCallback(idle);
    };
  }, []);

  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <Winter />
    </Suspense>
  );
}
