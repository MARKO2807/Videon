import { useEffect, useRef } from "react";

const FPS = 25;
const pad = (n) => String(n).padStart(2, "0");
const clockText = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;

// Camera viewfinder over the hero: corner brackets, a REC light and a running
// timecode that shows the visitor's real clock time (HH:MM:SS:FF at 25 fps).
// The timecode writes straight to the DOM so React never re-renders 25×/s, and
// it stops ticking while the hero is off screen or the tab is hidden.
export default function HeroHUD() {
  const clockRef = useRef(null);
  const framesRef = useRef(null);

  useEffect(() => {
    const clock = clockRef.current;
    const frames = framesRef.current;
    const hud = clock?.closest(".hero-hud");
    if (!clock || !frames || !hud) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer = 0;
    let visible = true;

    const paint = () => {
      const now = new Date();
      clock.textContent = clockText(now);
      frames.textContent = reduced ? ":00" : `:${pad(Math.floor((now.getMilliseconds() / 1000) * FPS))}`;
    };

    const start = () => {
      if (timer || !visible || document.hidden) return;
      paint();
      timer = window.setInterval(paint, reduced ? 1000 : 1000 / FPS);
    };
    const stop = () => {
      window.clearInterval(timer);
      timer = 0;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    observer.observe(hud);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    paint();
    start();

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="hero-hud" aria-hidden="true">
      <span className="hero-hud-corner hero-hud-corner--tl" />
      <span className="hero-hud-corner hero-hud-corner--tr" />
      <span className="hero-hud-corner hero-hud-corner--bl" />
      <span className="hero-hud-corner hero-hud-corner--br" />

      <div className="hero-hud-rec">
        <i className="hero-hud-rec-dot" />
        <span>REC</span>
      </div>

      <div className="hero-hud-tc">
        <span className="hero-hud-tc-label">TC</span>
        <span className="hero-hud-tc-time">
          <span ref={clockRef}>{clockText(new Date())}</span>
          <em ref={framesRef}>:00</em>
        </span>
      </div>
    </div>
  );
}
