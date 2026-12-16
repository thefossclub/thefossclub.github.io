"use client"

import { useState } from "react"
import EventCard from "@/components/event-card"
import { Reveal } from "@/components/motion"
import { IconChevronDown, IconChevronUp } from "@/components/icons"

const PREVIEW_COUNT = 3

interface PastEvent {
  title: string
  date: string
  description: string
  image: string
  link?: string
}

export default function PastEvents({ events }: { events: PastEvent[] }) {
  const [expanded, setExpanded] = useState(false)
  const shown = expanded ? events : events.slice(0, PREVIEW_COUNT)
  const peek = expanded ? [] : events.slice(PREVIEW_COUNT, PREVIEW_COUNT + 3)
  const hasMore = events.length > PREVIEW_COUNT

  return (
    <>
      <Reveal id="past-events-grid" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((event, index) => (
          <EventCard
            key={event.title}
            title={event.title}
            date={event.date}
            description={event.description}
            image={event.image}
            index={index}
            link={event.link}
          />
        ))}
      </Reveal>
      {peek.length > 0 && (
        <div
          inert
          aria-hidden="true"
          className="pointer-events-none mt-6 grid h-40 gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent)] sm:grid-cols-2 lg:grid-cols-3"
        >
          {peek.map((event, index) => (
            <div key={event.title} className={index === 1 ? "hidden sm:block" : index === 2 ? "hidden lg:block" : ""}>
              <EventCard
                title={event.title}
                date={event.date}
                description={event.description}
                image={event.image}
                index={index}
              />
            </div>
          ))}
        </div>
      )}
      {hasMore && (
        <div className={`flex justify-center ${peek.length > 0 ? "-mt-12 relative" : "mt-8"}`}>
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-controls="past-events-grid"
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background px-5 py-2.5 font-medium text-primary transition-ui hover:bg-primary/10"
          >
            {expanded ? "Show less" : `Show all ${events.length} events`}
            {expanded ? <IconChevronUp className="h-4 w-4" /> : <IconChevronDown className="h-4 w-4" />}
          </button>
        </div>
      )}
    </>
  )
}
