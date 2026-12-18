import { useId, type CSSProperties } from "react";

const RING_R = 72;
const RING_LEN = Math.round(2 * Math.PI * RING_R * 10) / 10;

/** Rubber-stamp texture: speckled ink holes + slightly rough edges. */
function InkFilter({ id, seed, light = false }: { id: string; seed: number; light?: boolean }) {
  return (
    <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed} result="noise" />
      <feColorMatrix in="noise" type="matrix" values={light ? "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -6 0 0 0 4.6" : "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -5 0 0 0 3.15"} result="speckle" />
      <feComposite in="SourceGraphic" in2="speckle" operator="in" result="inked" />
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed={seed + 3} result="warp" />
      <feDisplacementMap in="inked" in2="warp" scale={light ? 1.2 : 2.4} xChannelSelector="R" yChannelSelector="G" />
    </filter>
  );
}

interface StampProps {
  className?: string;
  style?: CSSProperties;
  /** Hero copy: entrance thump + spinning ring. Off for the still, enlarged view. */
  animated?: boolean;
}

/** Purely visual; the parent supplies the accessible name. */
export function Stamp({ className = "", style, animated = true }: StampProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ringPath = `ring-${uid}`;
  const inkA = `ink-a-${uid}`;
  const inkB = `ink-b-${uid}`;

  return (
    <div data-anim={animated ? "stamp" : undefined} className={`select-none ${className}`} style={style} aria-hidden="true">
      <div className="relative w-full h-full text-accent">
        {/* Rotating text ring (its own layer, so the filtered ink is rasterised once and only rotated) */}
        <div className={`${animated ? "stamp-ring " : ""}absolute inset-0`}>
        <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <InkFilter id={inkA} seed={4} light={!animated} />
            <path id={ringPath} d={`M100,100 m-${RING_R},0 a${RING_R},${RING_R} 0 1,1 ${RING_R * 2},0 a${RING_R},${RING_R} 0 1,1 -${RING_R * 2},0`} />
          </defs>
          <g filter={`url(#${inkA})`} fill="currentColor">
            <text style={{ fontFamily: "var(--font-sans)", fontWeight: 900, fontSize: 15.5 }}>
              <textPath href={`#${ringPath}`} textLength={RING_LEN} lengthAdjust="spacing">
                AI NATIVE ENGINEER ✦ AI NATIVE ENGINEER ✦
              </textPath>
            </text>
          </g>
        </svg>
        </div>

        {/* Static frame + emblem */}
        <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <InkFilter id={inkB} seed={11} light={!animated} />
          </defs>
          <g filter={`url(#${inkB})`} fill="none" stroke="currentColor">
            <circle cx="100" cy="100" r="95" strokeWidth="5" />
            <circle cx="100" cy="100" r="89" strokeWidth="1.3" />
            <circle cx="100" cy="100" r="61" strokeWidth="1.8" />
            <circle cx="100" cy="100" r="56" strokeWidth="1.2" strokeDasharray="1.2 3.2" strokeLinecap="round" />
            <path d="M62 112 H138" strokeWidth="1.3" />
            <path d="M62 85 H138" strokeWidth="1.3" />
          </g>
          <g filter={`url(#${inkB})`} fill="currentColor">
            <text x="100" y="77" textAnchor="middle" style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: 8.5, letterSpacing: 3 }}>
              ★ ★ ★
            </text>
            <text x="100" y="109" textAnchor="middle" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 30, letterSpacing: 1 }}>
              AR
            </text>
            <text x="100" y="126" textAnchor="middle" style={{ fontFamily: "var(--font-sans)", fontWeight: 900, fontSize: 8, letterSpacing: 2.6 }}>
              FULL STACK
            </text>
            <text x="100" y="138" textAnchor="middle" style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 6.5, letterSpacing: 2 }}>
              PRODUCT · ENG
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
