"use client";

import { useState, useEffect, type CSSProperties } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";
import { LogoMark } from "@/components/ui/logo-mark";
import { SOCIALS } from "@/lib/socials";

const navItems = [
  { name: "Home", id: "hero" },
  { name: "Experience", id: "experience" },
  { name: "Skills", id: "skills" },
  { name: "Contact", id: "contact" },
];

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIds, setActiveIds] = useState<string[]>(["hero"]);

  // Active items: whatever crosses the middle band of the viewport. Experience and skills sit side by side on
  // large screens, so both can be active at once. An element marked data-nav="<id>" stands in for #<id>.
  useEffect(() => {
    const on = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.nav || entry.target.id;
          if (entry.isIntersecting) on.add(id);
          else on.delete(id);
        }
        if (on.size) setActiveIds(navItems.map((n) => n.id).filter((id) => on.has(id)));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach(({ id }) => {
      const el = document.querySelector(`[data-nav="${id}"]`) ?? document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // The contact section ends with a full social band, so the rail's links step aside once it is reached
  const [socialAway, setSocialAway] = useState(false);
  useEffect(() => {
    let io: IntersectionObserver | undefined;
    const attach = () => {
      const el = document.getElementById("contact");
      if (!el) return false;
      io = new IntersectionObserver(([e]) => setSocialAway(e.isIntersecting), { rootMargin: "0px 0px -40% 0px" });
      io.observe(el);
      return true;
    };
    if (attach()) return () => io?.disconnect();
    // sections mount a moment after the rail
    const mo = new MutationObserver(() => attach() && mo.disconnect());
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io?.disconnect();
    };
  }, []);

  // Lock page scroll and allow Escape while the mobile menu is open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    // let the drawer start closing before the scroll so both animations stay smooth
    window.setTimeout(() => scrollToId(id), isOpen ? 120 : 0);
  };

  return (
    <>
      {/* ---------- Desktop / tablet rail ---------- */}
      <m.nav
        aria-label="Primary"
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:flex fixed right-0 top-0 h-[100dvh] w-20 flex-col items-center justify-between py-8 border-l border-secondary/70 bg-background/70 backdrop-blur-md z-40"
      >
        <m.button
          type="button"
          aria-label="Back to top"
          onClick={() => scrollToId("hero")}
          whileHover={{ scale: 1.08, rotate: 8 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center w-12 h-12 rounded-xl bg-black border border-white/12 shadow-[0_8px_24px_-10px_rgba(232,22,38,0.55)] transition-colors hover:border-accent/60"
        >
          <LogoMark className="w-9 h-9 text-accent" />
        </m.button>

        <ul className="flex flex-col gap-1 items-center">
          {navItems.map((item) => {
            const active = activeIds.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={active ? "true" : undefined}
                  className="nav-item group relative grid place-items-center w-10 h-10"
                >
                  <span className="sr-only">{item.name}</span>
                  <span aria-hidden="true" className="nav-pip" data-active={active}>
                    <span className="nav-letter">{item.name.charAt(0)}</span>
                  </span>
                  <span className="pointer-events-none absolute right-full mr-2 px-2.5 py-1 rounded-md bg-secondary/90 border border-secondary text-xs font-medium whitespace-nowrap opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0">
                    {item.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="rail-social flex flex-col gap-2.5 items-center" data-away={socialAway} inert={socialAway}>
          {SOCIALS.map((social, k) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              title={social.name}
              style={{ "--k": k } as CSSProperties}
              className="rail-link flex items-center justify-center w-10 h-10 rounded-lg bg-secondary/50 hover:bg-secondary hover:text-accent"
            >
              <social.icon className="w-4 h-4" aria-hidden="true" />
            </a>
          ))}
          <button
            type="button"
            aria-label="Contact"
            title="Contact"
            onClick={() => scrollToId("contact")}
            style={{ "--k": SOCIALS.length } as CSSProperties}
            className="rail-link flex items-center justify-center w-10 h-10 rounded-lg bg-secondary/50 hover:bg-secondary hover:text-accent"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </m.nav>

      {/* ---------- Mobile ---------- */}
      <m.button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setIsOpen((o) => !o)}
        className="md:hidden fixed top-4 right-4 z-50 flex items-center justify-center w-11 h-11 rounded-full bg-background/75 backdrop-blur-md border border-secondary shadow-lg"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={isOpen ? "x" : "menu"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </m.span>
        </AnimatePresence>
      </m.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <m.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden fixed inset-0 bg-black/60 z-40"
              onClick={() => setIsOpen(false)}
            />
            <m.nav
              key="drawer"
              aria-label="Mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              className="md:hidden fixed right-0 top-0 h-[100dvh] w-[min(80vw,300px)] bg-background border-l border-secondary z-40 flex flex-col px-6 pt-24 pb-8"
            >
              <ul className="flex flex-col gap-1">
                {navItems.map((item, index) => {
                  const active = activeIds.includes(item.id);
                  return (
                    <m.li
                      key={item.id}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + index * 0.04, duration: 0.3 }}
                    >
                      <button
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-baseline gap-3 py-2.5 text-left font-display font-extrabold text-[1.75rem] leading-tight transition-colors ${
                          active ? "text-accent" : "text-foreground/80 hover:text-foreground"
                        }`}
                      >
                        <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                        {item.name}
                      </button>
                    </m.li>
                  );
                })}
              </ul>

              <div className="mt-auto pt-6 border-t border-secondary flex gap-3">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex items-center justify-center w-11 h-11 rounded-xl bg-secondary/60 hover:bg-secondary hover:text-accent transition-colors"
                  >
                    <social.icon className="w-5 h-5" aria-hidden="true" />
                  </a>
                ))}
                <button
                  type="button"
                  aria-label="Contact"
                  onClick={() => handleNavClick("contact")}
                  className="flex items-center justify-center w-11 h-11 rounded-xl bg-secondary/60 hover:bg-secondary hover:text-accent transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </m.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
