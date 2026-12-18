import { startTransition, useEffect, useState } from "react";
import { Hero } from "@/components/sections/hero";
import { LoadingScreen } from "@/components/ui/loading-screen";
import { CustomCursor } from "@/components/ui/custom-cursor";

type Rest = typeof import("./app-rest");

// The rest of the site downloads as soon as the reveal starts (the hero's assets are in by then) and renders once
// the loader is gone, so slow connections don't wait for it after the animation.
let restModule: Promise<Rest> | null = null;
const fetchRest = () => (restModule ??= import("./app-rest"));

export default function App() {
  const [introReady, setIntroReady] = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);
  const [rest, setRest] = useState<Rest | null>(null);

  // Render the rest once the reveal has finished, on an idle moment, so it never stalls the circle on slow phones.
  useEffect(() => {
    if (!loaderGone) return;
    let alive = true;
    // rendered as a transition so React time-slices the work instead of one long task
    const load = () => fetchRest().then((mod) => alive && startTransition(() => setRest(mod)));
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(load, { timeout: 600 })
      : window.setTimeout(load, 120);
    return () => {
      alive = false;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [loaderGone]);

  return (
    <div className="flex min-h-screen bg-background text-foreground relative">
      <CustomCursor />
      <LoadingScreen
        onDone={() => {
          setIntroReady(true);
          fetchRest();
        }}
        onGone={() => setLoaderGone(true)}
      />
      {rest && <rest.Chrome />}
      <main className="flex-1 w-full min-w-0 overflow-x-clip relative z-10 md:pr-20">
        <section id="hero" aria-label="Introduction">
          <Hero ready={introReady} />
        </section>
        {rest && <rest.Sections />}
      </main>
    </div>
  );
}
