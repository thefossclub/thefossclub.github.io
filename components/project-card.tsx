"use client"

import { FaGithub } from "react-icons/fa"
import Link from "next/link"

interface ProjectCardProps {
  title: string
  description: string
  link: string | null
  index: number
}

export default function ProjectCard({ title, description, link, index }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-md transition-ui hover:border-primary/40 hover:shadow-xl focus-within:border-primary/40 focus-within:shadow-xl motion-safe:hover:-translate-y-1 motion-reduce:transform-none sm:p-6">
      <div
        aria-hidden="true"
        className="relative mb-6 flex h-36 items-center justify-between overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-primary/5 to-background/60 px-5"
      >
        <div className="absolute -right-5 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl transition-transform duration-500 motion-reduce:transition-none group-hover:scale-110" />
        <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-card/80 text-primary shadow-sm">
          <FaGithub className="h-6 w-6" />
        </div>
        <span className="relative font-mono text-5xl font-bold tracking-tighter text-primary/20 transition-ui group-hover:text-primary/35">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="absolute bottom-5 left-5 flex gap-1.5">
          <span className="h-1.5 w-8 rounded-full bg-primary/50" />
          <span className="h-1.5 w-4 rounded-full bg-primary/20" />
          <span className="h-1.5 w-2 rounded-full bg-primary/10" />
        </div>
      </div>

      <h3 className="mb-3 text-2xl font-bold text-gradient-green">{title}</h3>
      <p className="mb-6 grow text-sm leading-relaxed text-muted-foreground sm:text-base">
        {description}
      </p>
      {link ? (
        <Link
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link mt-auto inline-flex items-center self-start rounded-xl border border-primary/20 bg-primary/5 px-4 py-2.5 text-sm font-semibold text-primary transition-ui hover:border-primary/40 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          <FaGithub className="mr-2 h-4 w-4" />
          View on GitHub
          <span className="ml-1 transition-ui group-hover/link:translate-x-1">→</span>
        </Link>
      ) : (
        <span className="mt-auto inline-flex items-center self-start rounded-xl border border-border bg-muted/40 px-4 py-2.5 text-sm font-semibold text-muted-foreground">
          <FaGithub className="mr-2 h-4 w-4 opacity-60" aria-hidden="true" />
          Repository link unavailable
        </span>
      )}
    </article>
  )
}
