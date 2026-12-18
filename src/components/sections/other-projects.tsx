"use client"

import { motion } from "framer-motion"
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
    <section className="relative py-20 md:py-32 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Other Projects" subtitle="Things I've built beyond my day job" />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {otherProjects.map((project) => (
            <motion.a
              key={project.link}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="group block p-6 rounded-xl border border-secondary/50 hover:border-accent/50 bg-secondary/20 backdrop-blur-sm transition-all duration-300 hover:bg-secondary/30"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h3 className="text-xl font-bold group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-accent text-sm font-semibold">{project.type}</p>
                </div>
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors shrink-0" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>
              <span className="text-xs font-mono text-muted-foreground group-hover:text-accent transition-colors break-all">
                {project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
