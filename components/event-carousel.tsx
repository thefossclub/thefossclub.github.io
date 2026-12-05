"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import EventCard from "@/components/event-card"

interface Event {
  title: string
  date: string
  description: string
  image: string
  link?: string
}

interface EventCarouselProps {
  events: Event[]
}

export default function EventCarousel({ events }: EventCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  useEffect(() => {
    const element = scrollRef.current
    if (!element) return

    const updateScrollState = () => {
      const firstCard = element.firstElementChild as HTMLElement | null
      const firstCardPosition = firstCard
        ? firstCard.getBoundingClientRect().left -
          element.getBoundingClientRect().left +
          element.scrollLeft
        : 0

      setCanScrollLeft(element.scrollLeft > firstCardPosition + 1)
      setCanScrollRight(
        element.scrollLeft < element.scrollWidth - element.clientWidth - 1,
      )
    }

    updateScrollState()
    element.addEventListener("scroll", updateScrollState, { passive: true })
    const resizeObserver = new ResizeObserver(updateScrollState)
    resizeObserver.observe(element)

    return () => {
      element.removeEventListener("scroll", updateScrollState)
      resizeObserver.disconnect()
    }
  }, [events.length])

  const scrollToAdjacentCard = (direction: -1 | 1) => {
    const element = scrollRef.current
    if (!element) return

    const cards = Array.from(element.children) as HTMLElement[]
    const positions = cards.map(
      (card) =>
        card.getBoundingClientRect().left -
        element.getBoundingClientRect().left +
        element.scrollLeft,
    )
    const currentIndex = positions.reduce(
      (nearest, position, index) =>
        Math.abs(position - element.scrollLeft) <
        Math.abs(positions[nearest] - element.scrollLeft)
          ? index
          : nearest,
      0,
    )
    const nextIndex = Math.max(
      0,
      Math.min(cards.length - 1, currentIndex + direction),
    )
    const maxScroll = element.scrollWidth - element.clientWidth
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth"

    element.scrollTo({
      left: Math.max(0, Math.min(positions[nextIndex], maxScroll)),
      behavior,
    })
  }

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Scroll to previous event"
        aria-controls="events-carousel"
        disabled={!canScrollLeft}
        onClick={() => scrollToAdjacentCard(-1)}
        className="absolute left-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/95 text-foreground shadow-md transition-ui hover:border-primary/40 hover:text-primary disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:inline-flex sm:h-11 sm:w-11"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <div
        ref={scrollRef}
        id="events-carousel"
        className="flex snap-x snap-proximity items-stretch gap-4 overflow-x-auto px-4 pb-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:gap-6 sm:px-12 md:gap-8"
      >
        {events.map((event, index) => (
          <div
            key={`${event.title}-${event.date}`}
            className="flex w-[88%] flex-none snap-start flex-col sm:w-[350px] md:w-[400px]"
          >
            <EventCard
              title={event.title}
              date={event.date}
              description={event.description}
              image={event.image}
              index={index}
              link={event.link}
            />
          </div>
        ))}
      </div>
      <button
        type="button"
        aria-label="Scroll to next event"
        aria-controls="events-carousel"
        disabled={!canScrollRight}
        onClick={() => scrollToAdjacentCard(1)}
        className="absolute right-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/95 text-foreground shadow-md transition-ui hover:border-primary/40 hover:text-primary disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:inline-flex sm:h-11 sm:w-11"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  )
}
