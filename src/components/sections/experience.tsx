import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, X } from "lucide-react";

interface Role {
  id: string;
  company: string;
  role: string;
  duration?: string;
  location: string;
  current?: boolean;
  summary: string;
  points: string[];
}

// Newest first
const ROLES: Role[] = [
  {
    id: "consolto",
    company: "Consolto",
    role: "Full Stack AI Native Engineer",
    duration: "Mar 2026 – Present",
    location: "Remote",
    current: true,
    summary: "Consolto is an expert marketplace that connects people with the right experts.",
    points: [
      "Building the AI-native system architecture behind how the product is designed, built and shipped",
      "Leading product development end to end, from idea and roadmap to launch and iteration",
      "Helping businesses adopt agentic AI solutions that automate everyday work",
      "Planning and running AI-powered marketing campaigns that bring experts and customers onto the marketplace",
      "Turning customer feedback into clear product decisions and fast, reliable releases",
    ],
  },
  {
    id: "nuvr",
    company: "NUVR",
    role: "Software Development Engineer - 1",
    duration: "Jan 2026 – Feb 2026",
    location: "Bengaluru, Karnataka",
    summary:
      "Contributed to building and debugging web applications. Worked with REST APIs and MySQL databases while learning modern development practices.",
    points: [
      "Fixed critical bugs in production environment",
      "Developed 5+ REST API endpoints",
      "Improved database query performance by 35%",
    ],
  },
  {
    id: "macleods",
    company: "Macleods Pharmaceuticals",
    role: "Software Developer",
    duration: "Jan 2024 – Dec 2025",
    location: "Mumbai, Maharashtra",
    summary:
      "Developed and maintained full-stack web applications. Led frontend architecture decisions and implemented GraphQL API integration.",
    points: [
      "Developed and maintained full-stack web applications",
      "Led frontend architecture decisions and implemented GraphQL API integration",
    ],
  },
];

/** "Jan 2026 – Present | Remote", split by the hero's red rule */
function Meta({ role, className = "" }: { role: Role; className?: string }) {
  const parts = [role.duration, role.location].filter(Boolean) as string[];
  return (
    <p className={`flex flex-wrap items-center gap-y-1 font-semibold text-pearl/65 ${className}`}>
      {parts.map((p, i) => (
        <span key={p} className="inline-flex items-center">
          {i > 0 && <span aria-hidden="true" className="mx-[0.7em] inline-block h-[0.95em] w-[2px] rounded-full bg-accent" />}
          {i > 0 && <span className="sr-only">, </span>}
          {p}
        </span>
      ))}
    </p>
  );
}

function Current() {
  return (
    <span className="inline-flex items-center gap-2 font-sans text-[11px] font-extrabold uppercase tracking-[0.18em] text-accent">
      <span className="live-dot" aria-hidden="true" />
      Current
    </span>
  );
}

/** Experience: one type-led row per role, newest first, each opening its own details dialog. */
export function Experience() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [shown, setShown] = useState<Role>(ROLES[0]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (openId && dlg && !dlg.open) dlg.showModal();
  }, [openId]);

  return (
    <div data-nav="experience" className="min-w-0">
      <h3 className="sr-only">Experience</h3>
      <ol aria-label="Work experience, newest first" className="exp-rows">
        {ROLES.map((r, i) => (
          <li key={r.id} className="rv exp-row" style={{ "--i": 3 + i * 2 } as CSSProperties}>
            <article aria-labelledby={`exp-${r.id}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 flex-wrap items-center gap-x-3.5 gap-y-1">
                  <h4 id={`exp-${r.id}`} className="exp-company font-display font-extrabold uppercase leading-[0.95] text-white">
                    {r.company}
                  </h4>
                  {r.current && <Current />}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShown(r);
                    setOpenId(r.id);
                  }}
                  aria-haspopup="dialog"
                  className="exp-more group shrink-0"
                >
                  View more
                  <span className="sr-only"> about {r.company}</span>
                  <ArrowUpRight
                    className="h-[1.15em] w-[1.15em] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
              <p className="exp-role mt-[0.55em] font-extrabold uppercase tracking-[0.14em] text-white">{r.role}</p>
              <Meta role={r} className="exp-meta mt-[0.35em]" />
              <p className="exp-point mt-[0.7em] font-medium leading-[1.55] text-pearl/80 text-pretty">{r.points[0]}</p>
            </article>
          </li>
        ))}
      </ol>

      <dialog
        ref={dialogRef}
        aria-labelledby="exp-dialog-title"
        className="exp-dialog"
        onClose={() => setOpenId(null)}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
      >
        <div className="flex max-h-[86svh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-6 sm:px-9 sm:py-7">
            <div className="min-w-0">
              {shown.current && <Current />}
              <h2
                id="exp-dialog-title"
                className="mt-2 font-display text-[1.75rem] sm:text-[2.4rem] font-extrabold uppercase leading-[0.95] text-white"
              >
                {shown.company}
              </h2>
              <p className="mt-3 text-[13px] sm:text-sm font-extrabold uppercase tracking-[0.14em] text-white">{shown.role}</p>
              <Meta role={shown} className="mt-1.5 text-[13px] sm:text-sm" />
            </div>
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close details"
              className="grid place-items-center w-11 h-11 shrink-0 rounded-full border border-white/15 text-white transition-colors hover:border-accent"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          <div className="overflow-y-auto overscroll-contain px-6 py-6 sm:px-9 sm:py-8">
            <p className="text-[15px] sm:text-base leading-relaxed text-pearl/70">{shown.summary}</p>
            <ul className="mt-6 space-y-3.5">
              {shown.points.map((p) => (
                <li key={p} className="flex gap-3.5 text-[15px] sm:text-base leading-relaxed text-pearl/90">
                  <span aria-hidden="true" className="mt-[0.4em] h-[0.95em] w-[2px] shrink-0 rounded-full bg-accent" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </div>
  );
}
