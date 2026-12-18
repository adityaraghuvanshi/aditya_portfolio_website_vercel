"use client";

import { m, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const MIN_MS = 900;
const MAX_MS = 1800;

interface LoadingScreenProps {
  /** Called as the loader starts fading out, so the page intro can overlap it. */
  onDone?: () => void;
}

export function LoadingScreen({ onDone }: LoadingScreenProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setIsLoading(false);
      onDone?.();
    };

    const start = performance.now();
    const fontsReady = (document as Document & { fonts?: FontFaceSet }).fonts?.ready ?? Promise.resolve();
    fontsReady.then(() => {
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      window.setTimeout(finish, wait);
    });
    const cap = window.setTimeout(finish, MAX_MS);

    document.documentElement.style.overflow = "hidden";
    return () => {
      window.clearTimeout(cap);
      document.documentElement.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isLoading) document.documentElement.style.overflow = "";
  }, [isLoading]);

  return (
    <AnimatePresence>
      {isLoading && (
        <m.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-background overflow-hidden"
          aria-label="Loading"
          role="status"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="absolute w-[70vmin] h-[70vmin] rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(167, 139, 250, 0.22) 0%, rgba(167, 139, 250, 0) 65%)",
                animation: `loader-wave 2.4s cubic-bezier(0.4, 0, 0.2, 1) ${i * 0.8}s infinite`,
                transform: "scale(0.1)",
                opacity: 0,
              }}
            />
          ))}

          <span
            className="absolute w-24 h-24"
            style={{ animation: "loader-orbit 3s linear infinite" }}
          >
            {[...Array(6)].map((_, i) => {
              const angle = (i / 6) * Math.PI * 2;
              return (
                <span
                  key={i}
                  className="absolute w-1 h-1 rounded-full bg-accent/60"
                  style={{
                    left: `calc(50% + ${Math.cos(angle) * 40}px - 2px)`,
                    top: `calc(50% + ${Math.sin(angle) * 40}px - 2px)`,
                  }}
                />
              );
            })}
          </span>

          <span
            className="relative w-2 h-2 rounded-full bg-accent"
            style={{
              boxShadow: "0 0 15px rgba(167, 139, 250, 0.6), 0 0 30px rgba(167, 139, 250, 0.3)",
              animation: "loader-pulse 1.6s ease-in-out infinite",
            }}
          />
        </m.div>
      )}
    </AnimatePresence>
  );
}
