/**
 * Everything that isn't needed to paint the loader and the hero. Loaded as a separate chunk once the
 * intro starts revealing, so slow connections spend their first bytes on what is actually on screen.
 */
import { useEffect, type ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { Navbar } from "@/components/navbar";
import { Career } from "@/components/sections/career";
import { Contact } from "@/components/sections/contact";
import { CrackEffect } from "@/components/ui/crack-effect";

function Motion({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Fixed-position chrome: navigation, click effect, analytics. */
export function Chrome() {
  return (
    <Motion>
      <CrackEffect />
      <Navbar />
      {/* Vercel serves the analytics script only on deployments */}
      {import.meta.env.PROD && !/^(localhost|127\.|\[::1\])/.test(window.location.hostname) && <Analytics />}
    </Motion>
  );
}

/** The sections below the hero. */
export function Sections() {
  // Honour deep links such as /#contact once the sections exist
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id && id !== "hero") document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <Motion>
      <section id="experience" aria-labelledby="career-title">
        <Career />
      </section>
      <section id="contact" aria-labelledby="connect-title">
        <Contact />
      </section>
    </Motion>
  );
}
