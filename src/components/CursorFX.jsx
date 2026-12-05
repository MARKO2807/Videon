import { useEffect, useRef } from "react";
import "./CursorFX.css";

const TRAIL_MS = 320;
const MAX_POINTS = 60;

export default function CursorFX() {
  const dotRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const dot = dotRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!dot || !ctx) return;

    document.body.classList.add("has-custom-cursor");

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const points = [];
    let target = { x: width / 2, y: height / 2 };
    let current = { ...target };
    let frame = 0;

    const onMove = (e) => {
      target = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(render);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const render = () => {
      // Ease the dot toward the pointer so the trail has something to draw.
      current.x += (target.x - current.x) * 0.3;
      current.y += (target.y - current.y) * 0.3;

      const now = performance.now();
      // Only record real movement, so a resting pointer lets the trail run out.
      const last = points[points.length - 1];
      if (!last || Math.abs(last.x - current.x) > 0.1 || Math.abs(last.y - current.y) > 0.1) {
        points.push({ x: current.x, y: current.y, t: now });
      }
      while (points.length > MAX_POINTS || (points.length && now - points[0].t > TRAIL_MS)) {
        points.shift();
      }

      dot.style.transform = `translate3d(${current.x - 5}px, ${current.y - 5}px, 0)`;

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 1; i < points.length; i += 1) {
        const prev = points[i - 1];
        const point = points[i];
        const age = (now - point.t) / TRAIL_MS;
        const life = Math.max(0, 1 - age);

        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(point.x, point.y);
        ctx.strokeStyle = `rgba(255, 45, 122, ${life * 0.55})`;
        ctx.lineWidth = life * 4.5;
        ctx.shadowColor = "rgba(255, 0, 95, 0.9)";
        ctx.shadowBlur = life * 16;
        ctx.stroke();
      }

      // Park the loop once the dot has settled and the trail has faded, so an
      // idle pointer costs nothing; the next pointermove wakes it up.
      const settled =
        Math.abs(target.x - current.x) < 0.1 && Math.abs(target.y - current.y) < 0.1;
      if (settled && points.length < 2) {
        ctx.clearRect(0, 0, width, height);
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div className="cursor-root" aria-hidden="true">
      <canvas ref={canvasRef} className="cursor-trail-canvas" />
      <div ref={dotRef} className="cursor-laser-dot" />
    </div>
  );
}
