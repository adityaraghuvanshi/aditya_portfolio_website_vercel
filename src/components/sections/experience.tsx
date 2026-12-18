"use client"

import { m } from "framer-motion"
import { Calendar, MapPin } from "lucide-react"
import { SectionTitle } from "@/components/ui/section-title"

const experiences = [
  {
    role: "Full Stack AI Native Engineer",
    company: "Consolto",
    duration: "Jan 2026 - Present",
    location: "Remote",
    description:
      "Building Consolto, an expert marketplace that connects people with the right experts. Own the product end-to-end, from idea and architecture through to shipping AI-native features in production.",
    achievements: [
      "Led product development from scratch, taking the marketplace from zero to production",
      "Designed the full-stack architecture across frontend, backend and data layers",
      "Built AI-native workflows into the core product experience",
      "Shipped end-to-end features with ownership from spec to deployment",
    ],
    tech: ["React", "Next.js", "TypeScript", "Node.js", "LLMs", "PostgreSQL"],
  },
  {
    role: "Software Developer",
    company: "Macleods Pharmaceuticals.",
    duration: "Jan 2024 - Dec 2025",
    location: "Mumbai, Maharashtra",
    description:
      "Developed and maintained full-stack web applications. Led frontend architecture decisions and implemented GraphQL API integration.",
    achievements: [
      "Developed and maintained full-stack web applications.",
      "Led frontend architecture decisions and implemented GraphQL API integration.",
    ],
    tech: ["React", "React Native", "Node.js", "TypeScript", "JavaScript", "Express.js", "Tailwind CSS", "GraphQL", "MongoDB", "Firebase", "Git", "GitHub", "Linux"],
  },
]

export function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  }

  return (
    <section className="relative py-20 md:py-28 px-5 sm:px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Professional Experience" subtitle="My journey in full-stack development" />

        <m.ol
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative"
        >
          {experiences.map((exp, index) => {
            const isLast = index === experiences.length - 1
            const isCurrent = exp.duration.includes("Present")
            return (
              <m.li key={exp.company} variants={itemVariants} className="group relative flex gap-4 sm:gap-6">
                {/* Timeline rail: dot + connector that spans the full card height */}
                <div aria-hidden="true" className="relative flex flex-col items-center pt-6 shrink-0">
                  <span className="relative flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5">
                    {isCurrent && <span className="absolute inset-0 rounded-full bg-accent/50 animate-ping" />}
                    <span className="relative w-full h-full rounded-full bg-accent ring-4 ring-background" />
                  </span>
                  {!isLast && <span className="mt-2 w-px flex-1 bg-gradient-to-b from-accent/70 via-accent/25 to-accent/10" />}
                </div>

                <div className={`flex-1 min-w-0 ${isLast ? "" : "pb-6 sm:pb-8"}`}>
                  <div className="p-5 sm:p-6 md:p-7 rounded-2xl border border-secondary hover:border-accent/50 bg-secondary/20 hover:bg-secondary/30 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 mb-3">
                      <div className="min-w-0">
                        <h3 className="text-lg sm:text-xl font-bold leading-snug group-hover:text-accent transition-colors">{exp.role}</h3>
                        <p className="text-accent font-semibold">{exp.company}</p>
                      </div>
                      {isCurrent && (
                        <span className="self-start shrink-0 mt-1 sm:mt-0.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/25">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                          Current
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                        {exp.duration}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                        {exp.location}
                      </div>
                    </div>

                    <p className="text-[15px] sm:text-base text-muted-foreground mb-5 leading-relaxed text-pretty">{exp.description}</p>

                    <div className="mb-5">
                      <p className="text-sm font-semibold mb-2.5">Key Achievements</p>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement) => (
                          <li key={achievement} className="text-sm text-muted-foreground flex items-start gap-2.5 leading-relaxed">
                            <span aria-hidden="true" className="mt-[0.55em] w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <ul className="flex flex-wrap gap-2">
                      {exp.tech.map((tech) => (
                        <li
                          key={tech}
                          className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/25 font-medium"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </m.li>
            )
          })}
        </m.ol>
      </div>
    </section>
  )
}
