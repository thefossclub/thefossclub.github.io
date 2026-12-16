import type { Transition, Variants } from "framer-motion"

export const EASE_OUT = [0.22, 1, 0.36, 1] as const

export const DURATION = {
  fast: 0.15,
  base: 0.2,
  enter: 0.4,
  slow: 0.6,
} as const

export const VIEWPORT = { once: true, amount: "some", margin: "0px 0px -10% 0px" } as const

const enter: Transition = { duration: DURATION.enter, ease: EASE_OUT }

export const fadeRise: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: enter },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.slow, ease: EASE_OUT } },
}
