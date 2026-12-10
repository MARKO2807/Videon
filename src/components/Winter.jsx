import { useEffect, useRef } from "react";
import SantaSleigh from "./SantaSleigh.jsx";
import "./Winter.css";

// Holiday layer over the whole site, on one canvas and one animation loop:
//  - gentle snow in three depths that drifts with the wind, scrolls with the
//    page by depth (so it feels like it falls in the scene, not on the glass)
//    and swirls away from the laser cursor;
//  - Santa's sleigh crosses the screen trailing stardust: once as the page
//    opens, then now and then.
// Typing "hohoho" anywhere calls him in early. Off for reduced motion.

const TAU = Math.PI * 2;
const FIRST_FLIGHT_MS = 500; // mounted by WinterLoader once the intro is done
const MAX_SPARKLES = 160;
const NEXT_FLIGHT_MS = [45000, 80000];
const SUMMON = "hohoho";

// far, middle, near
const LAYERS = [
  { share: 0.5, r: [0.6, 1.2], speed: [0.22, 0.42], alpha: [0.22, 0.45], depth: 0.3 },
  { share: 0.35, r: [1.2, 2], speed: [0.45, 0.8], alpha: [0.4, 0.7], depth: 0.6 },
  { share: 0.15, r: [2, 3.2], speed: [0.8, 1.25], alpha: [0.55, 0.9], depth: 1 },
];

const SPARKLE_COLORS = ["#ffffff", "#7afdff", "#ff6fa5", "#ffd36b"];

const rand = ([min, max]) => min + Math.random() * (max - min);
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

function makeSprite(size, draw) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = size;
  draw(sprite.getContext("2d"), size / 2);
  return sprite;
}

// Soft round flake: a bright core with a faint cool halo.
const dotSprite = () =>
  makeSprite(32, (ctx, c) => {
    const g = ctx.createRadialGradient(c, c, 0, c, c, c);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.28, "rgba(255,255,255,0.85)");
    g.addColorStop(0.5, "rgba(214,252,255,0.25)");
    g.addColorStop(1, "rgba(214,252,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, c * 2, c * 2);
  });

// Six-armed crystal for a few of the near flakes.
const crystalSprite = () =>
  makeSprite(64, (ctx, c) => {
    ctx.translate(c, c);
    ctx.strokeStyle = "rgba(255,255,255,0.95)";
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.shadowColor = "rgba(0,255,255,0.8)";
    ctx.shadowBlur = 6;
    for (let i = 0; i < 6; i += 1) {
      ctx.rotate(TAU / 6);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -24);
      ctx.moveTo(0, -12);
      ctx.lineTo(-6, -18);
      ctx.moveTo(0, -12);
      ctx.lineTo(6, -18);
      ctx.stroke();
    }
  });

// Four-point glint for the sleigh's stardust.
const sparkleSprite = (color) =>
  makeSprite(32, (ctx, c) => {
    const g = ctx.createRadialGradient(c, c, 0, c, c, c);
    g.addColorStop(0, color);
    g.addColorStop(0.18, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(c, 0);
    ctx.quadraticCurveTo(c, c, c * 2, c);
    ctx.quadraticCurveTo(c, c, c, c * 2);
    ctx.quadraticCurveTo(c, c, 0, c);
    ctx.quadraticCurveTo(c, c, c, 0);
    ctx.fill();
  });

export default function Winter() {
  const canvasRef = useRef(null);
  const santaRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    const santa = santaRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !santa) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    // Fewer flakes on weaker devices, and fewer again (see the loop) if the
    // page can't hold a steady frame rate with them.
    const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
    let budget = weak ? 0.6 : 1;
    const dot = dotSprite();
    const crystal = crystalSprite();
    const glints = SPARKLE_COLORS.map(sparkleSprite);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes = [];
    const sparkles = [];

    const makeFlake = (anywhere) => {
      const roll = Math.random();
      const layer = roll < LAYERS[0].share ? LAYERS[0] : roll < LAYERS[0].share + LAYERS[1].share ? LAYERS[1] : LAYERS[2];
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -12 - Math.random() * 60,
        r: rand(layer.r),
        vy: rand(layer.speed),
        a: rand(layer.alpha),
        depth: layer.depth,
        phase: Math.random() * TAU,
        sway: 0.05 + rand([0.12, 0.4]) * layer.depth,
        swaySpeed: rand([0.008, 0.02]),
        vx: 0,
        crystal: layer === LAYERS[2] && Math.random() < 0.28,
        rot: Math.random() * TAU,
        spin: rand([-0.012, 0.012]),
      };
    };

    const resize = () => {
      // Soft dots don't need a retina canvas; this keeps the fill cheap on
      // big and high-density screens.
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      fill();
    };

    const fill = () => {
      const max = Math.min(coarse ? 60 : 150, (width * height) / (coarse ? 7000 : 9500));
      const count = Math.round(max * budget);
      if (flakes.length > count) flakes = flakes.slice(0, count);
      while (flakes.length < count) flakes.push(makeFlake(true));
    };
    resize();
    window.addEventListener("resize", resize);

    // The laser cursor stirs the snow while it moves.
    const pointer = { x: -999, y: -999, t: 0 };
    const onPointer = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.t = performance.now();
    };
    if (!coarse) window.addEventListener("pointermove", onPointer, { passive: true });

    // --- Santa ----------------------------------------------------------

    let flight = null;
    let nextDir = Math.random() < 0.5 ? 1 : -1;
    let timer = 0;
    let waiting = false; // a flight came due while the tab was hidden

    const schedule = (ms) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (document.hidden) waiting = true;
        else launch();
      }, ms);
    };

    const launch = () => {
      if (flight) return;
      window.clearTimeout(timer);
      waiting = false;

      const sw = santa.offsetWidth;
      const sh = santa.offsetHeight;
      const dir = nextDir;
      nextDir = -nextDir;
      const startX = dir === 1 ? -sw - 30 : width + 30;
      const endX = dir === 1 ? width + 30 : -sw - 30;
      // A band in the upper part of the screen, below the header and the
      // hero's REC / timecode row.
      const top = Math.max(height * 0.2, 150);
      const y0 = top + Math.random() * height * 0.16;
      const y1 = clamp(y0 + (Math.random() - 0.5) * height * 0.14, top, height * 0.42);

      flight = {
        start: performance.now(),
        dur: clamp(Math.abs(endX - startX) / 0.26, 5200, 9500),
        dir,
        startX,
        endX,
        y0,
        y1,
        sw,
        sh,
      };
      santa.classList.add("is-flying");
    };

    const land = () => {
      flight = null;
      santa.classList.remove("is-flying");
      schedule(rand(NEXT_FLIGHT_MS));
    };

    const BOB = 14;
    const BOB_WAVES = 1.5;

    const flySanta = (now, k) => {
      const f = flight;
      const p = (now - f.start) / f.dur;
      if (p >= 1) {
        land();
        return;
      }

      const x = f.startX + (f.endX - f.startX) * p;
      const y = f.y0 + (f.y1 - f.y0) * p + Math.sin(p * TAU * BOB_WAVES) * BOB;
      const dy = f.y1 - f.y0 + BOB * TAU * BOB_WAVES * Math.cos(p * TAU * BOB_WAVES);
      const tilt = clamp((Math.atan(dy / (f.endX - f.startX)) * 180) / Math.PI, -12, 12);
      santa.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg) scaleX(${f.dir})`;

      // Stardust from the back of the sleigh and its runner.
      const rearX = x + f.sw * (f.dir === 1 ? 0.06 : 0.94);
      const rearY = y + f.sh * 0.78;
      const emit = Math.random() < 0.5 * k ? 2 : 1;
      for (let i = 0; i < emit && sparkles.length < MAX_SPARKLES; i += 1) {
        sparkles.push({
          x: rearX + (Math.random() - 0.5) * 14,
          y: rearY + (Math.random() - 0.5) * 10,
          vx: -f.dir * rand([0.15, 0.7]),
          vy: rand([-0.25, 0.35]),
          life: 0,
          max: rand([45, 95]),
          size: rand([4, 10]),
          glint: glints[(Math.random() * glints.length) | 0],
          tw: Math.random() * TAU,
        });
      }
    };

    // Easter egg: type "hohoho" anywhere.
    let typed = "";
    const onKey = (e) => {
      if (e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-SUMMON.length);
      if (typed === SUMMON) launch();
    };
    window.addEventListener("keydown", onKey);

    // --- loop -----------------------------------------------------------

    let raf = 0;
    let last = performance.now();
    let lastScroll = window.scrollY;
    let frames = 0;
    let slow = 0;

    const frame = (now) => {
      const dt = now - last;
      const k = Math.min(dt / 16.667, 3);
      last = now;

      // If a third of recent frames ran under ~40 fps, thin the snow out.
      frames += 1;
      if (dt > 25) slow += 1;
      if (frames === 120) {
        if (slow > 40 && budget > 0.35) {
          budget = Math.max(0.35, budget * 0.7);
          fill();
        }
        frames = 0;
        slow = 0;
      }

      // Scrolling moves the flakes with the page, more for nearer ones.
      const scroll = window.scrollY;
      let ds = scroll - lastScroll;
      lastScroll = scroll;
      if (Math.abs(ds) > 140) ds = 0; // a jump, not a scroll

      const wind = Math.sin(now * 0.00011) * 0.32 + Math.sin(now * 0.00041) * 0.14;
      const stirring = now - pointer.t < 160;
      const R = 110;

      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.phase += f.swaySpeed * k;
        f.x += (wind * f.depth + Math.sin(f.phase) * f.sway + f.vx) * k;
        f.y += f.vy * k - ds * f.depth * 0.4;
        f.vx *= 0.95 ** k;

        if (stirring) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R && d2 > 1) {
            const d = Math.sqrt(d2);
            const push = (1 - d / R) * 0.5 * f.depth * k;
            f.vx += (dx / d) * push;
            f.y += (dy / d) * push * 1.4;
          }
        }

        if (f.y > height + 14) {
          Object.assign(f, makeFlake(false));
        } else if (f.y < -70) {
          f.y = height + 10;
          f.x = Math.random() * width;
        }
        if (f.x < -14) f.x += width + 28;
        else if (f.x > width + 14) f.x -= width + 28;

        if (f.crystal) {
          f.rot += f.spin * k;
          const s = f.r * 5.2;
          ctx.globalAlpha = f.a;
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.drawImage(crystal, -s / 2, -s / 2, s, s);
          ctx.restore();
        } else {
          const s = f.r * 4;
          ctx.globalAlpha = f.a;
          ctx.drawImage(dot, f.x - s / 2, f.y - s / 2, s, s);
        }
      }

      if (flight) flySanta(now, k);

      if (sparkles.length) {
        ctx.globalCompositeOperation = "lighter";
        for (let i = sparkles.length - 1; i >= 0; i -= 1) {
          const s = sparkles[i];
          s.life += k;
          if (s.life >= s.max) {
            sparkles.splice(i, 1);
            continue;
          }
          s.x += s.vx * k;
          s.y += s.vy * k - ds * 0.3;
          s.vy += 0.008 * k;
          const fade = 1 - s.life / s.max;
          ctx.globalAlpha = fade * (0.55 + 0.45 * Math.sin(s.tw + s.life * 0.35));
          const size = s.size * (0.6 + fade * 0.6);
          ctx.drawImage(s.glint, s.x - size / 2, s.y - size / 2, size, size);
        }
        ctx.globalCompositeOperation = "source-over";
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf) return;
      last = performance.now();
      lastScroll = window.scrollY;
      frames = 0;
      slow = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onVisibility = () => {
      if (document.hidden) {
        stop();
        // Don't resume a flight that was cut off mid-air.
        if (flight) land();
      } else {
        start();
        if (waiting) launch();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    start();
    schedule(FIRST_FLIGHT_MS);

    return () => {
      stop();
      window.clearTimeout(timer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVisibility);
      santa.classList.remove("is-flying");
    };
  }, []);

  return (
    <div className="winter" aria-hidden="true">
      <canvas ref={canvasRef} className="winter-snow" />

      <div ref={santaRef} className="winter-santa">
        <SantaSleigh />
      </div>
    </div>
  );
}
