"use client";

import { useEffect, useState } from "react";
import { m, type Variants } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const STREAM_LINE = "idea → architecture → code → ship → iterate";
const EASE = [0.22, 1, 0.36, 1] as const;

const STATS = [
  { value: "3.5", label: "Years Experience" },
  { value: "10+", label: "Projects" },
  { value: "5", label: "Tech Stacks" },
];

function useStreamedText(text: string, start: boolean, startDelay = 900, speed = 38) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let interval: number | undefined;
    const timer = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            window.clearInterval(interval);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(timer);
      window.clearInterval(interval);
    };
  }, [text, start, startDelay, speed]);

  return text.slice(0, count);
}

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const nameTextStyle = {
  fontFamily: "var(--font-display)",
  fontWeight: 800,
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Typing line lives in its own component so each keystroke re-renders only this, not the whole hero. */
function StreamLine({ ready }: { ready: boolean }) {
  const streamed = useStreamedText(STREAM_LINE, ready);
  const done = streamed.length === STREAM_LINE.length;
  return (
    <div
      className="inline-flex items-center gap-2 max-w-full px-3.5 py-2 rounded-lg bg-secondary/40 border border-secondary font-mono text-[11px] min-[380px]:text-xs md:text-sm text-muted-foreground"
      aria-label={STREAM_LINE}
    >
      <span className="text-accent shrink-0" aria-hidden="true">&gt;</span>
      <span aria-hidden="true" className="whitespace-nowrap">
        {streamed}
        {/* reserves the final width so the pill never resizes while typing */}
        <span className="invisible">{STREAM_LINE.slice(streamed.length)}</span>
      </span>
      <span
        aria-hidden="true"
        className={`shrink-0 inline-block w-[0.5em] h-[1.1em] bg-accent ${done ? "animate-pulse" : ""}`}
      />
    </div>
  );
}

function NameStroke({ ready }: { ready: boolean }) {
  // Stroke drawing runs as a CSS animation (no per-frame JavaScript)
  const draw = { className: `name-draw${ready ? " is-ready" : ""}` };

  return (
    <>
      <p className="sr-only">Aditya Raghuvanshi</p>

      {/* Phones: two stacked lines so the name stays large and never clips */}
      <svg
        aria-hidden="true"
        className="sm:hidden w-full max-w-[22rem] mx-auto h-auto text-accent"
        viewBox="0 0 880 300"
        style={{ overflow: "visible" }}
      >
        <text x="50%" y="118" textAnchor="middle" style={{ ...nameTextStyle, fontSize: 128, letterSpacing: -3, strokeWidth: 4 }} {...draw}>
          Aditya
        </text>
        <text x="50%" y="262" textAnchor="middle" style={{ ...nameTextStyle, fontSize: 128, letterSpacing: -3, strokeWidth: 4 }} {...draw}>
          Raghuvanshi
        </text>
      </svg>

      {/* Tablet and up: single line */}
      <svg
        aria-hidden="true"
        className="hidden sm:block w-full max-w-5xl mx-auto h-auto text-accent"
        viewBox="0 0 1400 190"
        style={{ overflow: "visible" }}
      >
        <text x="50%" y="132" textAnchor="middle" style={{ ...nameTextStyle, fontSize: 120, letterSpacing: -4, strokeWidth: 2.5 }} {...draw}>
          Aditya Raghuvanshi
        </text>
      </svg>
    </>
  );
}

export function Hero({ ready = true }: { ready?: boolean }) {
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
  };

  return (
    <div className="relative min-h-[100svh] flex flex-col items-center justify-center px-5 sm:px-6 md:px-10 pt-24 pb-16 md:pt-20 md:pb-20 overflow-hidden">
      {/* Static ambient glow (no per-frame repaint) */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-accent/5" />
        <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-[min(90vw,900px)] aspect-square rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.10)_0%,rgba(167,139,250,0)_60%)]" />
      </div>

      <m.div
        initial={{ opacity: 0, y: -16, scale: 0.96 }}
        animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={{ duration: 0.9, ease: EASE }}
        className="w-full mb-6 md:mb-8"
      >
        <NameStroke ready={ready} />
      </m.div>

      <m.div
        variants={container}
        initial="hidden"
        animate={ready ? "visible" : "hidden"}
        className="w-full max-w-4xl mx-auto flex flex-col items-center text-center"
      >
        <m.div variants={item} className="mb-5 md:mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            Full Stack Developer
          </span>
        </m.div>

        <m.h1
          variants={item}
          className="text-[2.5rem] leading-[1.08] sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-5"
        >
          <span className="bg-gradient-to-r from-foreground via-violet-200 to-accent bg-clip-text text-transparent">
            Engineering Products
          </span>
          <br />
          <span className="text-accent">End to End.</span>
        </m.h1>

        <m.div variants={item} className="mb-6 md:mb-7 max-w-full">
          <StreamLine ready={ready} />
        </m.div>

        <m.p
          variants={item}
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 leading-relaxed text-pretty"
        >
          AI-native product engineer with 3.5 years of shipping production software. I take products from a blank page to real users: shaping the idea, designing the system, building across the stack, and owning what happens after launch.
        </m.p>

        <m.div variants={item} className="flex flex-col min-[420px]:flex-row gap-3 sm:gap-4 justify-center w-full min-[420px]:w-auto">
          <m.button
            type="button"
            onClick={() => scrollToId("experience")}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="h-12 px-7 rounded-xl bg-accent text-accent-foreground font-semibold inline-flex items-center justify-center gap-2 shadow-[0_8px_30px_-8px_rgba(167,139,250,0.6)] hover:shadow-[0_12px_40px_-8px_rgba(167,139,250,0.75)] transition-shadow"
          >
            View Experience
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </m.button>
          <m.button
            type="button"
            onClick={() => scrollToId("contact")}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="h-12 px-7 rounded-xl border border-accent/40 hover:border-accent hover:bg-accent/5 font-semibold transition-colors"
          >
            Get in Touch
          </m.button>
        </m.div>

        <m.div
          variants={item}
          className="mt-12 md:mt-16 grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 w-full max-w-2xl"
        >
          {STATS.map((stat) => (
            <m.div
              key={stat.label}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="flex flex-col items-center justify-center px-2 py-5 sm:p-6 md:p-7 rounded-2xl bg-secondary/40 border border-secondary hover:border-accent/50 transition-colors"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-accent leading-none mb-2 tabular-nums">
                {stat.value}
              </div>
              <div className="text-[11px] min-[380px]:text-xs sm:text-sm text-muted-foreground font-medium leading-snug">
                {stat.label}
              </div>
            </m.div>
          ))}
        </m.div>
      </m.div>
    </div>
  );
}
