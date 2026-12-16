"use client"

import { useEffect, useState } from "react"

interface InViewOptions {
  once?: boolean
  threshold?: number
  rootMargin?: string
  skip?: boolean
}

export function useInView<T extends Element = HTMLElement>({
  once = false,
  threshold = 0,
  rootMargin = "0px",
  skip = false,
}: InViewOptions = {}) {
  const [node, setNode] = useState<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!node || skip) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && once) {
          setInView(true)
          observer.disconnect()
          return
        }
        setInView(entry.isIntersecting)
      },
      { threshold, rootMargin },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [node, once, threshold, rootMargin, skip])

  return [setNode, inView] as const
}
