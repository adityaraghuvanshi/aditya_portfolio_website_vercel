"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label";

function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}

export function CustomCursor() {
  const enabled = useFinePointer();
  if (!enabled) return null;
  return <CursorLayer />;
}

type Puff = { x: number; y: number; vx: number; vy: number; r: number; grow: number; a: number; life: number; max: number };

/** Soft white radial sprite, rendered once and reused for every smoke puff. */
function makeSprite() {
  const s = document.createElement("canvas");
  s.width = s.height = 64;
  const g = s.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.55)");
  grad.addColorStop(0.7, "rgba(255,255,255,0.15)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return s;
}

function CursorLayer() {
  const layerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  // Modal dialogs live in the browser's top layer, above any z-index. The cursor layer is a popover so it
  // joins the top layer too, and it is re-raised whenever a dialog opens so it always stays above it.
  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || typeof layer.showPopover !== "function") return;
    const raise = () => {
      try {
        if (layer.matches(":popover-open")) layer.hidePopover();
        layer.showPopover();
      } catch {
        /* popover unsupported or detached: the z-index fallback still applies */
      }
    };
    raise();
    const mo = new MutationObserver((records) => {
      if (records.some((r) => (r.target as Element).tagName === "DIALOG" && (r.target as HTMLDialogElement).open)) raise();
    });
    mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    return () => {
      mo.disconnect();
      try {
        layer.hidePopover();
      } catch {
        /* already hidden */
      }
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const canvas = canvasRef.current!;
    const cursor = cursorRef.current!;
    const ctx = canvas.getContext("2d")!;
    const sprite = makeSprite();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const MAX = 120;
    const puffs: Puff[] = [];
    let raf = 0;
    let px = -100, py = -100; // last pointer position
    let lx = -100, ly = -100; // last spawn position
    let shown = false;
    let hover = false;
    let dirty = false;

    const place = () => {
      cursor.style.transform = `translate3d(${px}px, ${py}px, 0)`;
    };

    const spawn = (x: number, y: number, speed: number) => {
      const n = speed > 30 ? 2 : 1;
      for (let i = 0; i < n; i++) {
        if (puffs.length >= MAX) puffs.shift();
        const max = 48 + Math.random() * 30; // frames
        puffs.push({
          x: x + (Math.random() - 0.5) * 4,
          y: y + (Math.random() - 0.5) * 4,
          vx: (Math.random() - 0.5) * 0.5,
          vy: -0.25 - Math.random() * 0.45, // smoke rises
          r: 5 + Math.random() * 4,
          grow: 0.32 + Math.random() * 0.3,
          a: 0.075 + Math.random() * 0.05,
          life: max,
          max,
        });
      }
    };

    const frame = () => {
      if (dirty) {
        place();
        dirty = false;
      }
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.life -= 1;
        if (p.life <= 0) {
          puffs.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vx += (Math.random() - 0.5) * 0.06; // slight turbulence
        p.r += p.grow;
        const t = p.life / p.max; // 1 → 0
        const age = p.max - p.life;
        ctx.globalAlpha = p.a * Math.min(1, age / 6) * t * Math.sqrt(t); // soft fade-in, long fade-out
        const s = p.r * 2;
        ctx.drawImage(sprite, p.x - p.r, p.y - p.r, s, s);
      }
      ctx.globalAlpha = 1;
      raf = puffs.length || dirty ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      dirty = true;
      if (!shown) {
        shown = true;
        lx = px;
        ly = py;
        cursor.style.opacity = "1";
      }
      if (!reduceMotion) {
        const dist = Math.hypot(px - lx, py - ly);
        if (dist > 4) {
          // fill gaps on fast moves so the trail stays continuous
          const steps = Math.min(6, Math.floor(dist / 8) + 1);
          for (let s = 1; s <= steps; s++) {
            spawn(lx + ((px - lx) * s) / steps, ly + ((py - ly) * s) / steps, dist);
          }
          lx = px;
          ly = py;
        }
      }
      kick();
    };

    const onOver = (e: PointerEvent) => {
      const next = !!(e.target as HTMLElement | null)?.closest?.(INTERACTIVE);
      if (next !== hover) {
        hover = next;
        cursor.dataset.hover = String(next);
      }
    };

    const onDown = () => (cursor.dataset.down = "true");
    const onUp = () => (cursor.dataset.down = "false");

    const onLeave = () => {
      shown = false;
      cursor.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={layerRef} popover="manual" aria-hidden="true" className="cursor-layer">
      <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none z-[9998]" />
      <div
        ref={cursorRef}
        aria-hidden="true"
        data-hover="false"
        data-down="false"
        className="cursor-dot fixed left-0 top-0 pointer-events-none z-[9999] opacity-0 transition-opacity duration-200"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <span />
      </div>
    </div>
  );
}
