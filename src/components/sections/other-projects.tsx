"use client"

import { m } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { SectionTitle } from "@/components/ui/section-title"

const otherProjects = [
  {
    title: "Bhavya Wedding Invite",
    type: "Client Project",
    description:
      "A digital wedding invitation website designed and built for a client: an elegant, mobile-first experience for sharing event details with guests.",
    link: "https://bhavyaweddinginvite.vercel.app/",
  },
]

export function OtherProjects() {
  return (
    <section className="relative py-20 md:py-28 px-5 sm:px-6 md:px-10 bg-secondary/10">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Other Projects" subtitle="Things I've built beyond my day job" />

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {otherProjects.map((project) => (
            <m.a
              key={project.link}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden block w-full md:w-[calc(50%-0.75rem)] max-w-xl p-6 md:p-7 rounded-2xl border border-secondary hover:border-accent/50 bg-background/80 hover:bg-secondary/30 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h3 className="text-xl font-bold group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-accent text-sm font-semibold">{project.type}</p>
                </div>
                <span className="flex items-center justify-center w-10 h-10 -mt-1 -mr-1 rounded-xl bg-secondary/60 group-hover:bg-accent group-hover:text-accent-foreground text-muted-foreground transition-colors shrink-0">
                  <ExternalLink className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
              <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed mb-5 text-pretty">{project.description}</p>
              <span className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground group-hover:text-accent transition-colors break-all">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                {project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </span>
            </m.a>
          ))}
        </div>
      </div>
    </section>
  )
}
