import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { StackHeading } from "@/components/ui/stack-heading";
import { useInView } from "@/hooks/use-in-view";

/**
 * Experience (40%) and skills (55%) under a hero-style heading. Large landscape screens: one screen, two columns.
 * Phones and tablets: two screens, heading + experience, then skills & tech stack.
 */
export function Career() {
  const [ref, inView] = useInView<HTMLDivElement>("0px 0px -8% 0px");
  return (
    <div ref={ref} data-inview={inView} className="career">
      <div className="career-grid">
        <div className="career-screen career-screen--exp">
          <StackHeading id="career-title" top="Experience" bottom="& Skills" kTop={6.2} kBottom={4.9} max="var(--hd-max)" />
          <Experience />
        </div>
        <div className="career-screen career-screen--skills">
          <Skills />
        </div>
      </div>
    </div>
  );
}
