import type { CSSProperties } from "react";

interface StackHeadingProps {
  id?: string;
  /** Big red line, like the hero's first name */
  top: string;
  /** Pearl line underneath, like the surname */
  bottom: string;
  /** Rendered width of `top` / `bottom` divided by their font size (Coda 800, uppercase): keeps each line on one row */
  kTop: number;
  kBottom: number;
  /** Largest size of the red line, e.g. "12svh" */
  max: string;
  className?: string;
}

/**
 * Section heading in the hero's language: a huge red display word with a pearl line under it, flush with the
 * page's left edge (--pad) and sized to the container so it never wraps.
 */
export function StackHeading({ id, top, bottom, kTop, kBottom, max, className = "" }: StackHeadingProps) {
  const room = "(100cqw - 2 * var(--pad))";
  const topFs = `min(${max}, calc(${room} / ${kTop}))`;
  const bottomFs = `min(calc(${max} * 0.44), calc(${room} / ${kBottom}), calc(${topFs} * 0.6))`;
  return (
    <h2 id={id} className={`font-display font-extrabold uppercase select-none ${className}`}>
      <span
        className="rv block whitespace-nowrap text-accent leading-[0.85] tracking-[-0.015em] -ml-[0.012em]"
        style={{ fontSize: topFs, "--i": 0 } as CSSProperties}
      >
        {top}
      </span>{" "}
      <span
        className="rv block whitespace-nowrap text-pearl leading-none tracking-[0.02em] -ml-[0.028em]"
        style={{ fontSize: bottomFs, marginTop: `calc(${topFs} * 0.07)`, "--i": 2 } as CSSProperties}
      >
        {bottom}
      </span>
    </h2>
  );
}
