"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const GROUPS = [
  { word: "Business", keys: ["Strategy", "Automation", "Growth"] },
  { word: "Infra", keys: ["Cloud", "DevOps", "Scale"] },
  { word: "Solutions", keys: ["AI Agents", "RAG", "Integrations"] },
  { word: "Products", keys: ["Full Stack", "UX", "Zero to One"] },
];
const INTERVAL_MS = 2600;

/**
 * "AI native engineer for <word>": the big word rotates through the domains and the matching keyword chips light up.
 * Pausable (button, hover, focus), paused off-screen, and static for reduced-motion users.
 */
export function AiNativeFor({ active = true }: { active?: boolean }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false); // pointer or focus inside
  const [onScreen, setOnScreen] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const rotorRef = useRef<HTMLDivElement>(null);
  // how much narrower each word is than the widest one, so the pause button can sit right after the current word
  const [slack, setSlack] = useState<number[]>([]);

  useLayoutEffect(() => {
    const rotor = rotorRef.current;
    if (!rotor) return;
    const measure = () => {
      const widths = [...rotor.children].map((el) => (el as HTMLElement).offsetWidth);
      const max = Math.max(...widths);
      setSlack(widths.map((w) => max - w));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(rotor);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [reduce]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = active && !reduce && !paused && !hold && onScreen;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % GROUPS.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <div
      ref={rootRef}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <p className="sr-only">AI native engineer for business, infrastructure, solutions and products.</p>

      {reduce ? (
        <p
          aria-hidden="true"
          className="font-black uppercase leading-[1.05] tracking-[0.01em] text-white"
          style={{ fontSize: "var(--t-word)" }}
        >
          {GROUPS.map((g, i) => (
            <span key={g.word}>
              {g.word}
              {i < GROUPS.length - 1 && <span className="text-accent"> / </span>}
            </span>
          ))}
        </p>
      ) : (
        <div className="flex items-center gap-3 sm:gap-4">
          <div
            ref={rotorRef}
            aria-hidden="true"
            className="ai-rotor font-black uppercase leading-[1.05] tracking-[0.01em] text-white"
            style={{ fontSize: "var(--t-word)" }}
          >
            {GROUPS.map((g, i) => (
              <span
                key={g.word}
                data-state={i === index ? "in" : i === (index - 1 + GROUPS.length) % GROUPS.length ? "out" : "wait"}
              >
                {g.word}
                <span className="ai-caret" />
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play rotating focus areas" : "Pause rotating focus areas"}
            style={{ transform: `translate3d(${-(slack[index] ?? 0)}px, 0, 0)` }}
            className="ai-pause shrink-0 grid place-items-center w-8 h-8 rounded-full border border-white/15 text-pearl/80 transition-colors hover:border-accent hover:text-white focus-visible:border-accent"
          >
            {paused ? (
              <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" aria-hidden="true"><path d="M3 1.5v9l7-4.5z" fill="currentColor" /></svg>
            ) : (
              <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" aria-hidden="true"><path d="M3 1.5h2v9H3zM7 1.5h2v9H7z" fill="currentColor" /></svg>
            )}
          </button>
        </div>
      )}

      <ul aria-label="Focus areas" className="mt-3 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
        {GROUPS.flatMap((g, gi) =>
          g.keys.map((k) => (
            <li
              key={k}
              data-on={!reduce && gi === index ? "true" : "false"}
              onPointerEnter={(e) => e.pointerType === "mouse" && setIndex(gi)}
              className="ai-chip"
            >
              {k}
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
