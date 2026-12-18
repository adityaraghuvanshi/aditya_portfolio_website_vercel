"use client";

import { useEffect, useState, type CSSProperties } from "react";

type Track = "x" | "y" | "diag";

interface Particle {
  track: Track;
  /** vw for vertical tracks, vh otherwise */
  offset: number;
  duration: number;
  /** seconds into the cycle at page load, so the sky is never empty */
  phase: number;
  size: number;
  amp: number;
}

// Hand-tuned so particles are spread evenly across the screen at any moment.
const PARTICLES: Particle[] = [
  { track: "x", offset: 12, duration: 38, phase: 4, size: 9, amp: 2 },
  { track: "x", offset: 34, duration: 46, phase: 27, size: 7, amp: 4 },
  { track: "y", offset: 72, duration: 34, phase: 11, size: 8, amp: 0 },
  { track: "diag", offset: -20, duration: 52, phase: 33, size: 10, amp: 0 },
  { track: "x", offset: 58, duration: 42, phase: 18, size: 6, amp: 3 },
  { track: "y", offset: 24, duration: 40, phase: 29, size: 7, amp: 0 },
  { track: "x", offset: 82, duration: 50, phase: 9, size: 8, amp: 5 },
  { track: "diag", offset: 10, duration: 58, phase: 44, size: 7, amp: 0 },
  { track: "x", offset: 46, duration: 36, phase: 30, size: 5, amp: 2 },
  { track: "y", offset: 48, duration: 44, phase: 6, size: 6, amp: 0 },
  { track: "x", offset: 22, duration: 54, phase: 40, size: 6, amp: 4 },
  { track: "x", offset: 68, duration: 39, phase: 2, size: 9, amp: 3 },
  { track: "y", offset: 88, duration: 48, phase: 36, size: 5, amp: 0 },
  { track: "diag", offset: 35, duration: 62, phase: 15, size: 8, amp: 0 },
];

function useParticleCount() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 767px)");
    const lowEnd = (navigator.hardwareConcurrency || 4) <= 4;
    const update = () => {
      if (reduce.matches) return setCount(0);
      if (small.matches) return setCount(lowEnd ? 5 : 7);
      setCount(lowEnd ? 9 : PARTICLES.length);
    };
    update();
    reduce.addEventListener("change", update);
    small.addEventListener("change", update);
    return () => {
      reduce.removeEventListener("change", update);
      small.removeEventListener("change", update);
    };
  }, []);
  return count;
}

const KEYFRAME: Record<Track, string> = { x: "drift-x", y: "drift-y", diag: "drift-diag" };

export function AnimatedAsteroids() {
  const count = useParticleCount();

  return (
    <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {PARTICLES.slice(0, count).map((p, i) => {
        const trackStyle: CSSProperties = {
          top: p.track === "y" ? 0 : `${p.offset}vh`,
          left: p.track === "y" ? `${p.offset}vw` : 0,
          animation: `${KEYFRAME[p.track]} ${p.duration}s linear ${-p.phase}s infinite`,
        };
        const glow = p.size * 3;
        const dotStyle = {
          width: glow,
          height: glow,
          marginLeft: -glow / 2,
          marginTop: -glow / 2,
          "--twinkle": `${4 + (i % 4)}s`,
          animationDelay: `${-(i * 0.7)}s`,
        } as CSSProperties;
        return (
          <div key={i} className="particle-track" style={trackStyle}>
            <div className="particle" style={dotStyle} />
          </div>
        );
      })}
    </div>
  );
}
