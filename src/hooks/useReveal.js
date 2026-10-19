import { useEffect } from "react";

// Reveals anything marked [data-reveal] as it scrolls in. Elements opt in by
// attribute so each section controls its own stagger order.
export default function useReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = document.querySelectorAll("[data-reveal]");

    // Build the observer before hiding anything, so a failure here can never
    // leave the page stuck at opacity 0.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Fast momentum scrolling can carry an element past the viewport
          // between samples; anything already above it must still be shown.
          const scrolledPast = entry.boundingClientRect.top < 0;
          if (!entry.isIntersecting && !scrolledPast) return;
          entry.target.classList.add("reveal--visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );

    targets.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}
