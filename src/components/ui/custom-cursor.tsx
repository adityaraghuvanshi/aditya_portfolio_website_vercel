"use client";

import { useEffect, useRef, useState } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";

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

function CursorLayer() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // The ring trails slightly behind the pointer for a fluid feel; the dot is exact.
  const ringX = useSpring(x, { stiffness: 700, damping: 45, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 700, damping: 45, mass: 0.4 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("has-custom-cursor");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const MAX = 22;
    const points: { x: number; y: number; life: number }[] = [];
    let raf = 0;
    let hoverState = false;
    let shown = false;

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = points.length - 1; i >= 0; i--) {
        const p = points[i];
        p.life -= 0.045;
        if (p.life <= 0) {
          points.splice(i, 1);
          continue;
        }
        const r = 0.8 + p.life * 2.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196, 181, 253, ${p.life * 0.45})`;
        ctx.fill();
      }
      raf = points.length ? requestAnimationFrame(draw) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      if (!shown) {
        shown = true;
        setVisible(true);
      }
      if (!reduceMotion) {
        points.unshift({ x: e.clientX, y: e.clientY, life: 1 });
        if (points.length > MAX) points.length = MAX;
        if (!raf) raf = requestAnimationFrame(draw);
      }
    };

    const onOver = (e: PointerEvent) => {
      const next = !!(e.target as HTMLElement | null)?.closest?.(INTERACTIVE);
      if (next !== hoverState) {
        hoverState = next;
        setHovering(next);
      }
    };

    const onLeave = () => {
      shown = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none z-[9998]" />

      <m.div
        aria-hidden="true"
        className="fixed left-0 top-0 pointer-events-none z-[9999]"
        style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }}
      >
        <m.div
          className="-translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border-[1.5px] border-white/60"
          style={{ boxShadow: "0 0 18px rgba(167, 139, 250, 0.35), inset 0 0 8px rgba(255, 255, 255, 0.15)" }}
          animate={{
            scale: hovering ? 1.6 : 1,
            borderColor: hovering ? "rgba(167, 139, 250, 0.9)" : "rgba(255, 255, 255, 0.6)",
            backgroundColor: hovering ? "rgba(167, 139, 250, 0.08)" : "rgba(167, 139, 250, 0)",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      </m.div>

      <m.div
        aria-hidden="true"
        className="fixed left-0 top-0 pointer-events-none z-[9999]"
        style={{ x, y, opacity: visible ? 1 : 0 }}
      >
        <m.div
          className="-translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white"
          style={{ boxShadow: "0 0 8px rgba(255, 255, 255, 0.8)" }}
          animate={{ scale: hovering ? 0 : 1 }}
          transition={{ duration: 0.15 }}
        />
      </m.div>
    </>
  );
}
