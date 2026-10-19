import { useEffect } from "react";
import Lenis from "lenis";

// Smooth inertial scrolling, matching the feel of the reference site.
export default function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    let frame;

    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // Anchor scrolling has to go through Lenis, or it fights the native jump.
    const onAnchorClick = (e) => {
      const link = e.target.closest?.('a[href^="#"], [data-scroll-to]');
      if (!link) return;
      const id = link.dataset.scrollTo || link.getAttribute("href")?.slice(1);
      const target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -70 });
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
}
