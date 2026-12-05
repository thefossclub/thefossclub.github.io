"use client"

import { useMemo, useState, type CSSProperties } from "react"
import { useReducedMotion } from "framer-motion"
import ToolCard from "./tool-card"
import type { OpenSourceTool } from "@/lib/data"

const CARD_WIDTH = 256
const GAP = 16
const STEP = CARD_WIDTH + GAP

interface ScrollingToolsProps {
  tools: OpenSourceTool[]
}

export default function ScrollingTools({ tools }: ScrollingToolsProps) {
  const reducedMotion = useReducedMotion()
  const [dialogOpen, setDialogOpen] = useState(false)
  const extendedTools = useMemo(() => tools.concat(tools), [tools])
  const marqueeDurationSeconds = useMemo(() => {
    const sequencePx = tools.length * STEP
    const speedPxPerSec = 60
    return sequencePx / speedPxPerSec
  }, [tools.length])
  const marqueeStyle: CSSProperties & { "--marquee-duration": string } = {
    "--marquee-duration": `${marqueeDurationSeconds}s`,
    animationPlayState: dialogOpen ? "paused" : undefined,
  }

  return (
    <div className="relative overflow-hidden py-10 group">
      <style jsx>{`
        @keyframes oss-marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .oss-marqueeTrack {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: oss-marquee var(--marquee-duration) linear infinite;
        }

        @media (hover: hover) and (pointer: fine) {
          .group:hover .oss-marqueeTrack {
            animation-play-state: paused;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .oss-marqueeTrack {
            animation: none;
          }
        }
      `}</style>

      <div className="relative">
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
          aria-hidden="true"
        />
        <div
          className="oss-marqueeTrack flex w-max space-x-4 py-4"
          style={
            reducedMotion
              ? undefined
              : marqueeStyle
          }
          aria-label="Open source tools scrolling carousel"
        >
          {extendedTools.map((tool, index) => (
            <div key={`${tool.name}-${index}`} className="w-64 flex-shrink-0">
              <ToolCard tool={tool} onDialogOpenChange={setDialogOpen} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
