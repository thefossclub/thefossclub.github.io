"use client"

import Link from "next/link"
import { IconCalendar } from "@/components/icons"

interface EventCardProps {
  title: string
  date: string
  description: string
  image: string
  index: number
  link?: string
}

export default function EventCard({ title, date, description, image, link }: EventCardProps) {
  const card = (
    <div
      className={`h-full flex flex-col rounded-3xl overflow-hidden border border-border bg-card shadow-lg ${
        link ? "group transition-ui duration-200 hover:border-green-500/40" : ""
      }`}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 ease-smooth group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex items-center text-emerald-600 dark:text-emerald-500 mb-2">
          <IconCalendar className="h-4 w-4 mr-2" />
          <span className="text-sm font-medium">{date}</span>
        </div>
        <h3 className="text-2xl font-bold mb-3 text-foreground drop-shadow-sm line-clamp-2">
          {title}
        </h3>
        <p className="text-muted-foreground line-clamp-3">{description}</p>
      </div>
    </div>
  )

  if (link) {
    const className =
      "block w-full h-full rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    // FOSS Hack pages bring their own global stylesheet, so links into them
    // do a full page load instead of a client-side navigation.
    if (link.startsWith("/fosshack")) {
      return (
        <a href={link} className={className}>
          {card}
        </a>
      )
    }
    return (
      <Link href={link} className={className}>
        {card}
      </Link>
    )
  }

  return card
}
