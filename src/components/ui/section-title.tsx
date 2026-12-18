"use client"

import { m } from "framer-motion"

interface SectionTitleProps {
  title: string
  subtitle?: string
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="text-center mb-10 md:mb-14"
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-balance mb-3 md:mb-4">{title}</h2>
      {subtitle && <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">{subtitle}</p>}
      <div aria-hidden="true" className="mx-auto mt-5 h-px w-16 bg-gradient-to-r from-transparent via-accent/70 to-transparent" />
    </m.div>
  )
}
