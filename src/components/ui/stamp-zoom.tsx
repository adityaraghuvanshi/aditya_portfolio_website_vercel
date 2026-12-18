"use client";

import { useRef, type CSSProperties } from "react";
import { X } from "lucide-react";
import { Stamp } from "@/components/ui/stamp";

/**
 * The hero stamp as a control: on mouse/trackpad it zooms in place on hover, and a click or tap
 * (any device) opens a large, still, readable view in a modal dialog.
 */
export function StampZoom({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className={`stamp-zoom ${className}`}
      >
        <span className="sr-only">AI Native Engineer stamp. Open enlarged view</span>
        <Stamp style={style} className="w-full h-full" />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="stamp-dialog-title"
        className="stamp-dialog"
        // a click on the backdrop lands on the dialog element itself
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="flex flex-col items-center gap-5 sm:gap-6 p-4">
          <Stamp animated={false} className="w-[min(84vw,64svh,560px)] aspect-square" />
          <div className="text-center">
            <h2 id="stamp-dialog-title" className="font-display font-extrabold uppercase text-accent text-2xl sm:text-3xl tracking-[0.04em]">
              AI Native Engineer
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] text-pearl/80">
              AR <span className="text-accent">·</span> Full Stack <span className="text-accent">·</span> Product Engineer
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={close}
          autoFocus
          aria-label="Close enlarged stamp"
          className="fixed top-4 right-4 sm:top-6 sm:right-6 grid place-items-center w-11 h-11 rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:border-accent focus-visible:border-accent"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
}
