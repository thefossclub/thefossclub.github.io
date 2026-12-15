"use client"

import { m, type HTMLMotionProps } from "framer-motion"
import { VIEWPORT, fadeRise } from "@/lib/motion"

type RevealTrigger = "view" | "mount"

interface RevealProps extends HTMLMotionProps<"div"> {
  trigger?: RevealTrigger
}

function triggerProps(trigger: RevealTrigger) {
  return trigger === "mount"
    ? { initial: "hidden", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: VIEWPORT }
}

export function Reveal({ trigger = "view", ...props }: RevealProps) {
  return <m.div variants={fadeRise} {...triggerProps(trigger)} {...props} />
}
