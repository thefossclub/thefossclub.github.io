"use client"

import type React from "react"
import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { IconArrowRight, IconChevronLeft, IconChevronRight } from "@/components/icons"

// A row of cards that scrolls sideways with arrow buttons and ends with a
// "See all" card. Smooth scrolling only happens on click: a CSS smooth scroll
// with snapping scrolls the row on load and stops Chrome from measuring LCP.
export default function CardRow({
  children,
  seeAllHref,
  seeAllLabel,
}: {
  children: React.ReactNode[]
  seeAllHref: string
  seeAllLabel: string
}) {
  const rowRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const update = useCallback(() => {
    const row = rowRef.current
    if (!row) return
    setCanPrev(row.scrollLeft > 4)
    setCanNext(row.scrollLeft + row.clientWidth < row.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const row = rowRef.current
    if (!row) return
    update()
    row.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      row.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [update])

  const scroll = (direction: 1 | -1) => {
    const row = rowRef.current
    if (!row) return
    const card = row.firstElementChild as HTMLElement | null
    const step = card ? card.offsetWidth + 24 : row.clientWidth * 0.8
    row.scrollBy({ left: direction * step, behavior: "smooth" })
  }

  const button =
    "flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-ui hover:border-green-500/50 hover:text-green-500 disabled:pointer-events-none disabled:opacity-30"

  // Fade the edge that still has more cards behind it.
  const fade =
    canPrev && canNext
      ? "[mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
      : canNext
        ? "[mask-image:linear-gradient(to_right,black_92%,transparent)]"
        : canPrev
          ? "[mask-image:linear-gradient(to_right,transparent,black_8%)]"
          : ""

  return (
    <div>
      <div
        ref={rowRef}
        className={`flex snap-x snap-proximity gap-6 overflow-x-auto px-2 pb-2 scroll-px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${fade}`}
      >
        {children.map((child, index) => (
          <div key={index} className="flex w-[85%] flex-none snap-start sm:w-[360px]">
            {child}
          </div>
        ))}
        <Link
          href={seeAllHref}
          className="group flex w-[60%] flex-none snap-start flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-green-500/40 p-6 text-center font-semibold text-green-500 transition-ui hover:bg-green-500/10 sm:w-[240px]"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-green-500/40 transition-transform group-hover:translate-x-1">
            <IconArrowRight className="h-5 w-5" />
          </span>
          {seeAllLabel}
        </Link>
      </div>
      <div className="mt-6 hidden justify-end gap-3 px-2 sm:flex">
        <button type="button" onClick={() => scroll(-1)} disabled={!canPrev} aria-label="Scroll left" className={button}>
          <IconChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => scroll(1)} disabled={!canNext} aria-label="Scroll right" className={button}>
          <IconChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
