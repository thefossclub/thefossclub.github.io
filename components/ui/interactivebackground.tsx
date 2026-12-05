"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { useReducedMotion } from "framer-motion"

interface Star {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  opacity: number
  targetOpacity: number
  twinkleSpeed: number
}

const STAR_COUNT = 300
const REPULSION_RADIUS = 50
const REPULSION_FORCE = 1.8
const FRICTION = 0.76
const BASE_SPEED = 0.09
const HERO_REPULSION_RADIUS = 72
const HERO_REPULSION_FORCE = 2.4
const HERO_MIN_SPEED = 0.16
const HERO_MAX_SPEED = 0.35
const STAR_COLOR = "34,197,94"
const OPACITY_LEVELS = 12
const MAX_OPACITY = 0.65
const LEVEL_FILLS = Array.from(
  { length: OPACITY_LEVELS },
  (_, i) => `rgba(${STAR_COLOR},${(((i + 0.5) / OPACITY_LEVELS) * MAX_OPACITY).toFixed(3)})`
)

function rand(a: number, b: number) {
  return a + Math.random() * (b - a)
}

function makeStar(w: number, h: number): Star {
  const angle = Math.random() * Math.PI * 2
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: Math.cos(angle) * BASE_SPEED,
    vy: Math.sin(angle) * BASE_SPEED,
    radius: rand(0.89, 2.6),
    opacity: rand(0.08, 0.45),
    targetOpacity: rand(0.10, 0.65),
    twinkleSpeed: rand(0.08, 0.22),
  }
}

export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const starsRef = useRef<Star[]>([])
  const mouseRef = useRef({ x: -9999, y: -9999 })
  const isHeroHoveredRef = useRef(false)
  const rafRef = useRef<number>(0)
  const sizeRef = useRef({ w: 0, h: 0 })
  const pathname = usePathname()
  const reducedMotion = useReducedMotion()

  const skip =
    /^\/fosshack\/(2024|2025|2026)\/?$/.test(pathname ?? "") ||
    /^\/fosshack2026\/?$/.test(pathname ?? "")

  useEffect(() => {
    if (skip) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const init = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      sizeRef.current = { w: canvas.width, h: canvas.height }
      starsRef.current = Array.from({ length: STAR_COUNT }, () =>
        makeStar(canvas.width, canvas.height)
      )
      if (reducedMotion) draw()
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
      const hero = document.getElementById("home")
      isHeroHoveredRef.current =
        !!hero && e.target instanceof Node && hero.contains(e.target)
    }

    const onMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 }
      isHeroHoveredRef.current = false
    }

    const levels: Star[][] = Array.from({ length: OPACITY_LEVELS }, () => [])

    const draw = () => {
      const { w, h } = sizeRef.current
      ctx.clearRect(0, 0, w, h)
      const { x: mx, y: my } = mouseRef.current
      const isHeroHovered = isHeroHoveredRef.current
      const repulsionRadius = isHeroHovered ? HERO_REPULSION_RADIUS : REPULSION_RADIUS
      const repulsionForce = isHeroHovered ? HERO_REPULSION_FORCE : REPULSION_FORCE
      for (const level of levels) level.length = 0

      for (const s of starsRef.current) {
        const dx = s.x - mx
        const dy = s.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < repulsionRadius && dist > 0) {
          const force = (1 - dist / repulsionRadius) * repulsionForce
          s.vx += (dx / dist) * force
          s.vy += (dy / dist) * force
        }

        s.vx *= FRICTION
        s.vy *= FRICTION

        const speed = Math.sqrt(s.vx * s.vx + s.vy * s.vy)
        if (isHeroHovered && speed > HERO_MAX_SPEED) {
          const scale = HERO_MAX_SPEED / speed
          s.vx *= scale
          s.vy *= scale
        } else if (isHeroHovered && speed < HERO_MIN_SPEED) {
          if (speed > 0) {
            const scale = HERO_MIN_SPEED / speed
            s.vx *= scale
            s.vy *= scale
          } else {
            s.vx = HERO_MIN_SPEED
            s.vy = 0
          }
        } else if (!isHeroHovered && speed < BASE_SPEED) {
          s.vx += (s.vx / (speed || 1)) * 0.01
          s.vy += (s.vy / (speed || 1)) * 0.01
        }

        s.x += s.vx
        s.y += s.vy

        if (s.x < -2) s.x = w + 2
        if (s.x > w + 2) s.x = -2
        if (s.y < -2) s.y = h + 2
        if (s.y > h + 2) s.y = -2

        s.opacity += (s.targetOpacity - s.opacity) * s.twinkleSpeed
        if (Math.abs(s.opacity - s.targetOpacity) < 0.01) {
          s.targetOpacity = rand(0.04, 0.65)
          s.twinkleSpeed = rand(0.008, 0.022)
        }

        const level = Math.min(OPACITY_LEVELS - 1, Math.floor((s.opacity / MAX_OPACITY) * OPACITY_LEVELS))
        levels[Math.max(0, level)].push(s)
      }

      for (let i = 0; i < OPACITY_LEVELS; i++) {
        const stars = levels[i]
        if (stars.length === 0) continue
        ctx.beginPath()
        for (const s of stars) {
          ctx.moveTo(s.x + s.radius, s.y)
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2)
        }
        ctx.fillStyle = LEVEL_FILLS[i]
        ctx.fill()
      }

      if (!reducedMotion) rafRef.current = requestAnimationFrame(draw)
    }

    init()
    window.addEventListener("resize", init)
    window.addEventListener("mousemove", onMouseMove)
    window.addEventListener("mouseleave", onMouseLeave)
    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener("resize", init)
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("mouseleave", onMouseLeave)
    }
  }, [skip, reducedMotion])

  if (skip) return null

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
    />
  )
}
