"use client"

import Link from "next/link"
import { IconBrandGithub, IconExternalLink, IconGitBranch } from "@/components/icons"

interface ProjectCardProps {
  title: string
  description: string
  link: string
  index: number
  image?: string
  liveLink?: string
}

export default function ProjectCard({ title, description, link, image, liveLink }: ProjectCardProps) {
  const SourceIcon = link.startsWith("https://github.com/") ? IconBrandGithub : IconGitBranch

  return (
    <div
      className="h-full w-full flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-lg"
    >
      {image && (
        <img
          src={image}
          alt={`${title} preview`}
          className="aspect-video w-full border-b border-border object-cover"
          loading="lazy"
        />
      )}
      <div className="flex grow flex-col p-6">
        <h3 
          className="text-h3 mb-3 text-foreground"
        >
          {title}
        </h3>
        <p className="text-muted-foreground mb-6 grow">{description}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center text-sm font-medium text-primary transition-ui hover:text-primary"
          >
            <SourceIcon className="mr-2 h-4 w-4" />
            View Source
            <span className="ml-1 transition-ui group-hover/link:translate-x-1">→</span>
          </Link>
          {liveLink && (
            <Link
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-medium text-foreground transition-ui hover:text-primary"
            >
              <IconExternalLink className="mr-2 h-4 w-4" />
              Live site
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
