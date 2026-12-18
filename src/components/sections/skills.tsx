import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface Group {
  label?: string;
  skills: string[];
}
interface Category {
  id: string;
  name: string;
  groups: Group[];
}

const CATEGORIES: Category[] = [
  {
    id: "ai",
    name: "AI Engineering",
    groups: [
      {
        skills: [
          "Agentic AI",
          "AI Agents",
          "Multi-Agent Systems",
          "LLM Application Development",
          "Prompt Engineering",
          "Context Engineering",
          "RAG",
          "Embeddings & Vector Search",
          "Tool & Function Calling",
          "MCP (Model Context Protocol)",
          "AI Workflow Automation",
          "Evals & Guardrails",
          "AI-Native Product Design",
        ],
      },
    ],
  },
  {
    id: "fullstack",
    name: "Full Stack",
    groups: [
      {
        label: "Frontend & Mobile",
        skills: ["React", "Next.js", "React Native", "TypeScript", "JavaScript", "Tailwind CSS", "Responsive Design"],
      },
      {
        label: "Backend & APIs",
        skills: ["Python", "FastAPI", "Node.js", "Express.js", "REST APIs", "GraphQL", "Authentication", "Redis", "RabbitMQ"],
      },
      {
        label: "Data",
        skills: ["PostgreSQL", "MongoDB", "MySQL", "Firebase", "Schema Design", "SQL Optimization", "Database Migrations"],
      },
    ],
  },
  {
    id: "devops",
    name: "DevOps & Cloud",
    groups: [{ skills: ["AWS", "Docker", "CI/CD", "GitHub Actions", "Vercel", "Linux", "Git"] }],
  },
];

const STEP_MS = 4200;

/**
 * Skills & tech stack as a switcher in the hero's rotor language: big category words (the active one white with
 * the red caret), and that category's skills below in the hero's chip style. Like the hero rotor it advances on its
 * own: a thin red line fills under the active word and the next one takes over when it is full. It pauses with the
 * button, while the pointer or focus is inside, off-screen and in background tabs; reduced-motion users switch by hand.
 * Hover (fine pointers), click, tap or arrow keys pick a category. All panels share one grid cell: no height jumps.
 */
export function Skills() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const fine = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  useEffect(() => {
    const vis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", vis);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.25 });
    if (rootRef.current) io.observe(rootRef.current);
    return () => {
      document.removeEventListener("visibilitychange", vis);
      io.disconnect();
    };
  }, []);

  const auto = !reduce && !paused;
  const running = auto && !hold && onScreen && visible;
  const next = () => setActive((i) => (i + 1) % CATEGORIES.length);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = active;
    if (e.key in keys) next = (active + keys[e.key] + CATEGORIES.length) % CATEGORIES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = CATEGORIES.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div
      id="skills"
      ref={rootRef}
      className="min-w-0 scroll-mt-6"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setHold(false)}
    >
      <div className="rv flex items-center justify-between gap-4" style={{ "--i": 3 } as CSSProperties}>
        <h3 className="sk-label flex items-center gap-3 font-extrabold uppercase tracking-[0.22em] text-pearl">
          <span aria-hidden="true" className="h-[2px] w-7 rounded-full bg-accent" />
          Skills &amp; Tech Stack
        </h3>
        {!reduce && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play rotating skill areas" : "Pause rotating skill areas"}
            className="grid place-items-center w-8 h-8 shrink-0 rounded-full border border-white/15 text-pearl/80 transition-colors hover:border-accent hover:text-white focus-visible:border-accent"
          >
            {paused ? (
              <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" aria-hidden="true">
                <path d="M3 1.5v9l7-4.5z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" aria-hidden="true">
                <path d="M3 1.5h2v9H3zM7 1.5h2v9H7z" fill="currentColor" />
              </svg>
            )}
          </button>
        )}
      </div>

      <div role="tablist" aria-label="Skill areas" aria-orientation="vertical" onKeyDown={onKey} className="sk-tabs">
        {CATEGORIES.map((c, i) => {
          const on = i === active;
          return (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`sk-tab-${c.id}`}
              aria-selected={on}
              aria-controls={`sk-panel-${c.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onPointerEnter={(e) => fine && e.pointerType === "mouse" && setActive(i)}
              data-on={on}
              className="rv sk-tab"
              style={{ "--i": 4 + i } as CSSProperties}
            >
              <span className="sk-num" aria-hidden="true">
                0{i + 1}
              </span>
              <span className="sk-word">
                {c.name}
                {/* Always mounted, so a switch only flips data-on (style, no layout); CSS runs them on the active tab. */}
                <span className="ai-caret sk-caret" aria-hidden="true" />
                {auto && (
                  <span
                    aria-hidden="true"
                    className="sk-progress"
                    style={on ? { animationDuration: `${STEP_MS}ms`, animationPlayState: running ? "running" : "paused" } : undefined}
                    onAnimationEnd={on ? next : undefined}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="sk-panels rv" style={{ "--i": 8 } as CSSProperties}>
        {CATEGORIES.map((c, i) => {
          const on = i === active;
          let n = 0;
          return (
            <div
              key={c.id}
              role="tabpanel"
              id={`sk-panel-${c.id}`}
              aria-labelledby={`sk-tab-${c.id}`}
              data-on={on}
              className="sk-panel"
              inert={!on}
            >
              {c.groups.map((g, gi) => (
                <div key={g.label ?? c.id} className="sk-group" style={{ "--g": gi } as CSSProperties}>
                  {g.label && (
                    <h4 className="sk-group-label font-extrabold uppercase tracking-[0.18em] text-pearl/55">{g.label}</h4>
                  )}
                  <ul className="flex flex-wrap gap-[0.5em]">
                    {g.skills.map((s) => (
                      <li key={s} className="sk-chip-wrap" style={{ "--j": n++ } as CSSProperties}>
                        <span className="ai-chip sk-chip">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
