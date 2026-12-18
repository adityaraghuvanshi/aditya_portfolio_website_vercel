"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { PORTRAIT } from "@/lib/hero-assets";
import { StampZoom } from "@/components/ui/stamp-zoom";
import { AiNativeFor } from "@/components/ui/ai-native-for";

const NAME = "ADITYA";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function Hero({ ready = true }: { ready?: boolean }) {
  // Off-screen, the hero's endless animations (caret, stamp ring) pause; set on the node, no re-render.
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-away", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} data-ready={ready} className="hero relative min-h-[100svh] overflow-hidden bg-black [container-type:inline-size]">
      <h1 className="sr-only">Aditya Raghuvanshi, AI Native Product Engineer (Full Stack)</h1>

      {/* ---------- Portrait: background-free cutout, layered in front of the name ---------- */}
      <figure
        data-anim="fade-in"
        style={{ ...d(0), width: "var(--img-w)", height: "var(--img-h)", top: "var(--img-shift)" }}
        className="absolute my-0 inset-x-0 mx-auto wide:left-auto wide:right-0 wide:mx-0 z-[15] pointer-events-none
          [mask-image:linear-gradient(to_bottom,#000_76%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,#000_76%,transparent)]
          wide:[mask-image:linear-gradient(to_bottom,#000_86%,transparent)] wide:[-webkit-mask-image:linear-gradient(to_bottom,#000_86%,transparent)]"
      >
        <img
          src={PORTRAIT.src}
          srcSet={PORTRAIT.srcSet}
          sizes={PORTRAIT.sizes}
          width={PORTRAIT.width}
          height={PORTRAIT.height}
          alt="Portrait of Aditya Raghuvanshi"
          fetchPriority="high"
          decoding="async"
          className="block h-full w-full object-contain object-[50%_100%]"
        />
      </figure>

      {/* ---------- Stamp: bottom-right corner, on the portrait (hover zoom, click/tap for a large view) ---------- */}
      <StampZoom style={d(1.05)} className="hero-stamp" />

      {/* ---------- Copy ---------- */}
      <div
        className="relative z-10 flex min-h-[100svh] flex-col pb-14 wide:py-[max(1.5rem,4svh)] wide:max-md:pt-[4.5rem] wide:justify-center"
        style={{ paddingInline: "var(--pad)" }}
      >
        {/* stacked: the name starts below the portrait, with a clear gap */}
        <div aria-hidden="true" className="wide:hidden shrink-0 h-[calc(var(--img-end)+var(--name-gap))]" />

        <div
          aria-hidden="true"
          className="self-start whitespace-nowrap font-display font-extrabold text-accent leading-[0.85] tracking-[-0.015em] select-none -ml-[0.012em]"
          style={{ fontSize: "var(--name-fs)" }}
        >
          {NAME.split("").map((ch, i) => (
            <span key={i} data-anim="letter" className="inline-block origin-bottom" style={d(0.4 + i * 0.06)}>
              {ch}
            </span>
          ))}
        </div>

        <div style={{ maxWidth: "var(--left-w)", marginTop: "var(--m-surname)" }}>
          <p
            aria-hidden="true"
            data-anim="fade-up"
            style={{ ...d(0.6), fontSize: "var(--raghu-fs)" }}
            className="font-display font-extrabold uppercase text-pearl leading-none tracking-[0.02em] whitespace-nowrap -ml-[0.028em]"
          >
            Raghuvanshi
          </p>

          {/* Role: one line, two titles split by a red rule, flush with the name */}
          <p
            data-anim="fade-up"
            style={{ ...d(0.74), marginTop: "var(--m-role)", fontSize: "var(--t-role-fit)" }}
            className="hero-role flex items-center whitespace-nowrap font-extrabold uppercase leading-[1.6] text-white"
          >
            <span>Product Engineer</span>
            <span
              aria-hidden="true"
              className="ml-[0.76em] mr-[0.9em] inline-block h-[1.1em] w-[2px] shrink-0 rounded-full bg-accent shadow-[0_0_8px_rgba(232,22,38,0.85)]"
            />
            <span className="sr-only">, </span>
            <span>AI Native Full Stack</span>
          </p>

          <p
            data-anim="fade-up"
            style={{ ...d(0.86), marginTop: "var(--m-body)", fontSize: "var(--t-body)" }}
            className="leading-[1.6] font-medium text-pearl/80 text-pretty"
          >
            I build AI-native products end to end. For 3.5 years I've taken ideas from a blank page to real users: shaping
            the product, designing the system, shipping across the stack and owning what happens after launch. AI isn't
            bolted on. It's how I build.
          </p>

          {/* What the work spans */}
          <div data-anim="fade-up" style={{ ...d(0.98), marginTop: "var(--m-focus)" }}>
            <AiNativeFor active={ready} />
          </div>

        </div>
      </div>

      {/* Fade into the next section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-black z-10" />
    </div>
  );
}
