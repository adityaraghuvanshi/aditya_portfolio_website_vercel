"use client";

import { useState, useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Twitter, Mail, Code2, Menu, X } from "lucide-react";

// Toggle to show/hide Projects section
const SHOW_PROJECTS = false;

const navItems = [
  { name: "Home", id: "hero" },
  ...(SHOW_PROJECTS ? [{ name: "Featured", id: "projects" }] : []),
  { name: "Skills", id: "skills" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "other-projects" },
  { name: "Contact", id: "contact" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/adityaraghuvanshi", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/raghuvanshiaditya/", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com/adityaraghuv", label: "X (Twitter)" },
];

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Active section: whichever section crosses the middle band of the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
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
          className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent/60 shadow-[0_8px_24px_-8px_rgba(167,139,250,0.7)]"
        >
          <Code2 className="w-6 h-6 text-foreground" />
        </m.button>

        <ul className="flex flex-col gap-2 items-center">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-label={item.name}
                  aria-current={active ? "true" : undefined}
                  className="group relative flex items-center justify-center w-10 h-10"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      active ? "w-2.5 h-2.5 bg-accent shadow-[0_0_12px_rgba(167,139,250,0.8)]" : "w-2 h-2 bg-muted-foreground/70 group-hover:bg-accent"
                    }`}
                  />
                  <span className="pointer-events-none absolute right-full mr-2 px-2.5 py-1 rounded-md bg-secondary/90 border border-secondary text-xs font-medium whitespace-nowrap opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0">
                    {item.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-2 items-center">
          {socialLinks.map((social) => (
            <m.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.92 }}
              className="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary/50 hover:bg-secondary hover:text-accent transition-colors"
            >
              <social.icon className="w-4 h-4" />
            </m.a>
          ))}
          <m.button
            type="button"
            aria-label="Contact"
            title="Contact"
            onClick={() => scrollToId("contact")}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.92 }}
            className="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary/50 hover:bg-secondary hover:text-accent transition-colors"
          >
            <Mail className="w-4 h-4" />
          </m.button>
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
                  const active = activeSection === item.id;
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
                        className={`w-full flex items-baseline gap-3 py-3 text-left text-lg font-medium transition-colors ${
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
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex items-center justify-center w-11 h-11 rounded-xl bg-secondary/60 hover:bg-secondary hover:text-accent transition-colors"
                  >
                    <social.icon className="w-5 h-5" />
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
