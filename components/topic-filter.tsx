"use client"

import { useEffect, useRef, useState } from "react"
import { IconChevronDown, IconFilter } from "@/components/icons"

interface Topic {
  name: string
  href: string
}

export default function TopicFilter({ topics }: { topics: Topic[] }) {
  const menuRef = useRef<HTMLDetailsElement>(null)
  const [hash, setHash] = useState("")

  useEffect(() => {
    const update = () => setHash(window.location.hash)
    update()
    window.addEventListener("hashchange", update)
    return () => window.removeEventListener("hashchange", update)
  }, [])

  const active = topics.find((topic) => topic.href === hash)
  const close = () => menuRef.current?.removeAttribute("open")

  return (
    <details ref={menuRef} className="group relative">
      <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full border border-border px-5 py-2.5 text-small font-medium text-foreground transition-ui hover:border-primary/40 hover:text-primary [&::-webkit-details-marker]:hidden">
        <IconFilter className="h-4 w-4" />
        {active ? active.name : "Filter"}
        <IconChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
      </summary>
      <ul className="absolute left-0 z-20 mt-2 w-56 rounded-2xl border border-border bg-card p-2 shadow-lg">
        <li>
          <a
            href="#all-topics"
            onClick={close}
            className={`block rounded-lg px-3 py-2 text-small transition-ui hover:bg-muted ${
              active ? "text-foreground" : "text-primary"
            }`}
          >
            All topics
          </a>
        </li>
        {topics.map((topic) => (
          <li key={topic.href}>
            <a
              href={topic.href}
              onClick={close}
              className={`block rounded-lg px-3 py-2 text-small transition-ui hover:bg-muted ${
                topic.href === hash ? "text-primary" : "text-foreground"
              }`}
            >
              {topic.name}
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}
