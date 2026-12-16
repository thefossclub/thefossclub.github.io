"use client"

import type { HTMLAttributes } from "react"
import { useInView } from "@/hooks/use-in-view"

export function Reveal({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  const [ref, inView] = useInView<HTMLDivElement>({ once: true, rootMargin: "0px 0px -10% 0px" })
  return <div ref={ref} data-visible={inView} className={`reveal ${className}`} {...props} />
}
