import { useState } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { OtherProjects } from "@/components/sections/other-projects";
import { Contact } from "@/components/sections/contact";
import { LoadingScreen } from "@/components/ui/loading-screen";
import { AnimatedAsteroids } from "@/components/ui/animated-asteroids";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { CrackEffect } from "@/components/ui/crack-effect";

// Toggle to show/hide Projects section
const SHOW_PROJECTS = false;

export default function App() {
  const [introReady, setIntroReady] = useState(false);

  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
    <div className="flex min-h-screen bg-background text-foreground relative">
      <CustomCursor />
      <CrackEffect />
      <AnimatedAsteroids />
      <LoadingScreen onDone={() => setIntroReady(true)} />
      <Navbar />
      <main className="flex-1 w-full min-w-0 overflow-x-clip relative z-10 md:pr-20">
        <section id="hero">
          <Hero ready={introReady} />
        </section>
        {SHOW_PROJECTS && (
          <section id="projects">
            <Projects />
          </section>
        )}
        <section id="skills">
          <Skills />
        </section>
        <section id="experience">
          <Experience />
        </section>
        <section id="other-projects">
          <OtherProjects />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Analytics />
    </div>
    </MotionConfig>
    </LazyMotion>
  );
}
