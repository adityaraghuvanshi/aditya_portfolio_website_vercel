import { useEffect } from "react";
import { heroFontsReady, preloadPortrait } from "@/lib/hero-assets";

/**
 * The loader's markup (#ld) is static HTML in index.html, so its lines start colliding at first paint, before any
 * JavaScript has arrived. This component only takes it over: it waits for the hero's fonts and portrait, then opens
 * the circle and removes the loader. On a slow connection the collision has long played by then, so the reveal
 * starts the moment the hero is ready instead of after a fixed animation.
 */

/** The lines meet at ~40% of their 1.6s run; the circle opens from that impact. */
const COLLIDE_MS = 680;
/** Length of the circle reveal (matches .ld-root[data-phase="reveal"] in index.css). */
const REVEAL_MS = 1000;
/** Hard cap, counted from navigation start, so a slow network can never trap visitors on the loader. */
const MAX_MS = 7000;

const MESSAGES = ["Booting core systems", "Calibrating navigation array", "Establishing uplink", "Loading hero module"];

interface LoadingScreenProps {
  /** Called as the circle starts opening, so the hero intro plays inside the reveal. */
  onDone?: () => void;
  /** Called once the reveal has finished and the loader is gone. */
  onGone?: () => void;
}

export function LoadingScreen({ onDone, onGone }: LoadingScreenProps) {
  useEffect(() => {
    const root = document.getElementById("ld");
    if (!root) {
      onDone?.();
      onGone?.();
      return;
    }
    const msg = root.querySelector<HTMLElement>(".ld-msg");
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const timers: number[] = [];
    let revealed = false;

    // how long the collision has already been running (it started with the first paint)
    const elapsed = () => {
      const a = root.querySelector(".ld-line")?.getAnimations?.()[0];
      return a && a.playState !== "finished" && typeof a.currentTime === "number" ? a.currentTime : COLLIDE_MS;
    };

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      window.clearInterval(ticker);
      if (msg) {
        const tick = document.createElement("span");
        tick.className = "text-accent";
        tick.textContent = " ✓";
        msg.replaceChildren("All systems nominal", tick);
      }
      root.setAttribute("aria-label", "Loaded");
      root.dataset.phase = "reveal";
      onDone?.();
      timers.push(
        window.setTimeout(() => {
          root.remove();
          html.style.overflow = "";
          onGone?.();
        }, REVEAL_MS + 50),
      );
    };

    Promise.all([heroFontsReady(), preloadPortrait()]).then(() => {
      timers.push(window.setTimeout(reveal, Math.max(0, COLLIDE_MS - elapsed())));
    });
    timers.push(window.setTimeout(reveal, Math.max(0, MAX_MS - performance.now())));

    let i = 0;
    const ticker = window.setInterval(() => {
      i = Math.min(i + 1, MESSAGES.length - 1);
      if (msg) msg.textContent = MESSAGES[i];
    }, 700);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.clearInterval(ticker);
      if (!revealed) html.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
