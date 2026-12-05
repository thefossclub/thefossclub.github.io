"use client"

import Link from "next/link"
import { Calendar } from "lucide-react"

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
      className="group h-full flex flex-col rounded-3xl overflow-hidden border border-border bg-card shadow-md transition-ui duration-200 hover:border-primary/40 hover:shadow-xl focus-within:border-primary/40 focus-within:shadow-xl motion-safe:hover:-translate-y-1 motion-reduce:transform-none"
    >
      <div className="relative aspect-video overflow-hidden sm:aspect-auto sm:h-48">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-smooth group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
      </div>
      <div className="flex flex-grow flex-col p-4 sm:p-8">
        <div className="mb-3 flex items-center text-emerald-600 dark:text-emerald-500 sm:mb-4">
          <Calendar className="h-4 w-4 mr-2" />
          <span className="text-sm sm:text-base font-medium">{date}</span>
        </div>
        <h3 className="mb-3 text-xl font-bold text-foreground drop-shadow-sm sm:text-2xl">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      </div>
    </div>
  )

  if (link) {
    return (
      <Link
        href={link}
        className="block w-full h-full rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        {card}
      </Link>
    )
  }

  return card
}
