"use client"

import { m } from "framer-motion"
import { SectionTitle } from "@/components/ui/section-title"
import { Code, Server, Database, Cloud } from "lucide-react"

const skillCategories = [
  {
    category: "Mobile & Frontend",
    skills: ["React Native", "TypeScript", "React", "JavaScript", "Tailwind CSS", "Responsive Design"],
    icon: Code,
  },
  {
    category: "Backend & APIs",
    skills: ["Node.js", "Express.js", "REST API Design", "Authentication", "Redis", "RabbitMQ"],
    icon: Server,
  },
  {
    category: "Database",
    skills: ["PostgreSQL", "MongoDB", "SQL Optimization", "Schema Design", "Database Migrations"],
    icon: Database,
  },
  {
    category: "DevOps & Cloud",
    skills: ["Git", "Docker", "CI/CD", "AWS", "Linux", "GitHub Actions"],
    icon: Cloud,
  },
]

export function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="relative py-20 md:py-28 px-5 sm:px-6 md:px-10 bg-secondary/10">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title="Technical Skills" subtitle="Technologies and tools I work with" />

        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-4 sm:gap-6"
        >
          {skillCategories.map((category, index) => (
            <m.div
              key={index}
              variants={itemVariants}
              className="group relative overflow-hidden p-6 md:p-8 rounded-2xl border border-secondary hover:border-accent/50 bg-background/80 transition-[border-color,transform,background-color] duration-300 hover:-translate-y-1 hover:bg-secondary/30"
            >
              <div className="flex items-center gap-3.5 mb-5 md:mb-6">
                <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 shrink-0">
                  <category.icon className="w-5 h-5 text-accent" aria-hidden="true" />
                </span>
                <h3 className="text-lg md:text-xl font-bold group-hover:text-accent transition-colors">{category.category}</h3>
              </div>

              <ul className="flex flex-wrap gap-2 md:gap-2.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="px-3.5 py-1.5 md:px-4 md:py-2 rounded-full bg-accent/10 border border-accent/25 text-[13px] md:text-sm font-medium text-accent hover:bg-accent/20 hover:border-accent/50 transition-colors"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              <span
                aria-hidden="true"
                className="absolute left-0 bottom-0 h-0.5 w-full bg-gradient-to-r from-accent to-accent/0 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
              />
            </m.div>
          ))}
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 sm:mt-6 p-6 md:p-8 rounded-2xl border border-secondary bg-background/80"
        >
          <h3 className="text-lg md:text-xl font-bold mb-5 md:mb-6">Core Strengths</h3>
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-4 md:gap-y-5">
            {[
              { tech: "React Native & Mobile Development", level: 85 },
              { tech: "Node.js & API Development", level: 90 },
              { tech: "TypeScript & JavaScript", level: 90 },
              { tech: "PostgreSQL & Database Design", level: 85 },
              { tech: "System Design & Architecture", level: 75 },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex justify-between items-center gap-4 mb-2">
                  <span className="text-sm font-medium">{item.tech}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">{item.level}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary/60 overflow-hidden">
                  <m.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-accent/70 to-accent origin-left"
                    style={{ width: `${item.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  )
}