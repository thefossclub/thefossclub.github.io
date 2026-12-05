"use client"

import { useRef, useEffect, useState } from "react"

interface TimelineEvent {
  year: string
  title: string
  description?: string
}

interface TimelineProps {
  events: TimelineEvent[]
}

export default function Timeline({ events }: TimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const activeIndex = hoveredIndex ?? focusedIndex ?? selectedIndex

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (selectedIndex === null) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target
      if (
        target instanceof Element &&
        target.closest("[data-timeline-trigger], [data-timeline-popup]")
      ) {
        return
      }

      setSelectedIndex(null)
    }

    document.addEventListener("pointerdown", handlePointerDown)

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
    }
  }, [selectedIndex])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null)
        setHoveredIndex(null)
        setFocusedIndex(null)
      }
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  return (
    <div ref={trackRef} className="relative w-full max-w-5xl mx-auto px-4">
      {/* Desktop */}
      <div className="hidden md:block">
        <div className="relative pt-24 pb-4">
          {/* The line */}
          <div className="relative h-[2px]">
            <div
              className="absolute inset-0 bg-gradient-to-r from-green-500/20 via-green-500 to-green-400 origin-left transition-transform duration-700 ease-smooth"
              style={{ transform: visible ? "scaleX(1)" : "scaleX(0)" }}
            />
            {/* Glow behind the line */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-green-500/0 via-green-500/50 to-green-400/80 blur-sm origin-left transition-transform duration-700 ease-smooth"
              style={{ transform: visible ? "scaleX(1)" : "scaleX(0)" }}
            />
          </div>

          {/* Dots + labels positioned absolutely over the line */}
          {events.map((event, i) => {
            const isLast = i === events.length - 1
            const pct = events.length === 1 ? 50 : (i / (events.length - 1)) * 100
            const isOpen = activeIndex === i
            const distance = activeIndex === null ? Infinity : Math.abs(activeIndex - i)
            const scale = distance === 0 ? 1.7 : distance === 1 ? 1.25 : 1
            const popupId = `timeline-event-${i}-desktop`
            const popupAlignment =
              i < 2
                ? "left-0"
                : i >= events.length - 2
                  ? "right-0"
                  : "left-1/2 -translate-x-1/2"

            return (
              <div
                key={i}
                className="absolute flex flex-col items-center transition-[opacity,transform] duration-400 ease-smooth"
                style={{
                  left: `${pct}%`,
                  bottom: -3,
                  transform: `translateX(-50%)`,
                  opacity: visible ? 1 : 0,
                  transitionDelay: `${200 + i * 60}ms`,
                  zIndex: isOpen ? 20 : 1,
                }}
                onPointerEnter={(pointerEvent) => {
                  if (pointerEvent.pointerType === "mouse") setHoveredIndex(i)
                }}
                onPointerLeave={(pointerEvent) => {
                  if (pointerEvent.pointerType === "mouse") {
                    setHoveredIndex((current) => (current === i ? null : current))
                  }
                }}
              >
                {/* Label */}
                <div className="text-center mb-3 whitespace-nowrap">
                  <span className="text-xs font-bold tracking-widest text-green-500 dark:text-green-400 uppercase">
                    {event.year}
                  </span>
                  <span className="block text-[13px] text-foreground/75 leading-tight mt-1 max-w-[110px] whitespace-normal">
                    {event.title}
                  </span>
                </div>

                {/* Dot */}
                <div className="relative flex items-center justify-center">
                  <button
                    type="button"
                    aria-label={`View details for ${event.title} (${event.year})`}
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? popupId : undefined}
                    data-timeline-trigger
                    className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    onFocus={(event) => {
                      if (event.currentTarget.matches(":focus-visible")) {
                        setFocusedIndex(i)
                      }
                    }}
                    onBlur={() => setFocusedIndex((current) => (current === i ? null : current))}
                    onClick={() => {
                      setFocusedIndex(null)
                      setSelectedIndex((current) => (current === i ? null : i))
                    }}
                  >
                    {isLast && (
                      <span
                        className="absolute h-7 w-7 rounded-full bg-green-500/15"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`relative block rounded-full bg-green-500 transition-transform duration-200 ease-out ${
                        isLast ? "h-4 w-4" : "h-2.5 w-2.5"
                      }`}
                      style={{ transform: `scale(${scale})` }}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={popupId}
                      data-timeline-popup
                      role="region"
                      aria-labelledby={`${popupId}-title`}
                      aria-describedby={event.description ? `${popupId}-description` : undefined}
                      className={`absolute top-full z-30 mt-3 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-card p-5 text-left shadow-lg ${popupAlignment} md:w-96`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h4
                          id={`${popupId}-title`}
                          className="text-base font-bold leading-snug text-card-foreground sm:text-lg"
                        >
                          {event.title}
                        </h4>
                        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                          {event.year}
                        </span>
                      </div>
                      {event.description && (
                        <p
                          id={`${popupId}-description`}
                          className="mt-4 text-sm leading-relaxed text-muted-foreground"
                        >
                          {event.description}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Mobile: vertical */}
      <div className="md:hidden">
        <div className="relative ml-3">
          {/* Vertical line */}
          <div
            className="absolute left-0 top-0 bottom-0 w-[2px] origin-top transition-transform duration-700 ease-smooth"
            style={{ transform: visible ? "scaleY(1)" : "scaleY(0)" }}
          >
            <div className="w-full h-full bg-gradient-to-b from-green-500/20 via-green-500 to-green-400" />
            <div className="absolute inset-0 bg-gradient-to-b from-green-500/0 via-green-500/50 to-green-400/80 blur-sm" />
          </div>

          {events.map((event, i) => {
            const isLast = i === events.length - 1
            const isOpen = activeIndex === i
            const distance = activeIndex === null ? Infinity : Math.abs(activeIndex - i)
            const scale = distance === 0 ? 1.7 : distance === 1 ? 1.25 : 1
            const popupId = `timeline-event-${i}-mobile`

            return (
              <div
                key={i}
                className="relative flex items-start pl-8 pb-8 last:pb-0 transition-[opacity,transform] duration-400 ease-smooth"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateX(0)" : "translateX(-8px)",
                  transitionDelay: `${200 + i * 60}ms`,
                }}
              >
                {/* Dot */}
                <div className="absolute left-0 top-1 -translate-x-1/2 flex items-center justify-center">
                  <button
                    type="button"
                    aria-label={`View details for ${event.title} (${event.year})`}
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? popupId : undefined}
                    data-timeline-trigger
                    className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    onFocus={(event) => {
                      if (event.currentTarget.matches(":focus-visible")) {
                        setFocusedIndex(i)
                      }
                    }}
                    onBlur={() => setFocusedIndex((current) => (current === i ? null : current))}
                    onClick={() => {
                      setFocusedIndex(null)
                      setSelectedIndex((current) => (current === i ? null : i))
                    }}
                  >
                    {isLast && (
                      <span
                        className="absolute h-6 w-6 rounded-full bg-green-500/15"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`relative block rounded-full bg-green-500 transition-transform duration-200 ease-out ${
                        isLast ? "h-3.5 w-3.5" : "h-2 w-2"
                      }`}
                      style={{ transform: `scale(${scale})` }}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {/* Label */}
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-bold tracking-widest text-green-500 dark:text-green-400 uppercase">
                    {event.year}
                  </span>
                  <span className="block text-sm text-foreground/75 leading-snug mt-1">
                    {event.title}
                  </span>
                  {isOpen && (
                    <div
                      id={popupId}
                      data-timeline-popup
                      role="region"
                      aria-labelledby={`${popupId}-title`}
                      aria-describedby={event.description ? `${popupId}-description` : undefined}
                      className="mt-4 w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-lg"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h4
                          id={`${popupId}-title`}
                          className="break-words text-base font-bold leading-snug text-card-foreground"
                        >
                          {event.title}
                        </h4>
                        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                          {event.year}
                        </span>
                      </div>
                      {event.description && (
                        <p
                          id={`${popupId}-description`}
                          className="mt-4 text-sm leading-relaxed text-muted-foreground"
                        >
                          {event.description}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
