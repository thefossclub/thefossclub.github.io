import {
  IconBrandArchLinux,
  IconBrandDebian,
  IconBrandDocker,
  IconBrandFirefox,
  IconBrandGit,
  IconBrandGolang,
  IconBrandKubernetes,
  IconBrandLinux,
  IconBrandPostgresql,
  IconBrandPython,
  IconBrandRaspberryPi,
  IconBrandRust,
} from "@/components/icons"

import type React from "react"

// Open source logos drifting on both sides of the hero. Pure CSS animation,
// hidden on small screens and stopped for people who prefer reduced motion.
// Positions are measured from the centre of the hero, so the logos stay close
// to the text on any wide screen. Bigger and brighter means more important;
// smaller and fainter ones sit further back.
type Item = {
  Icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode
  label: string
  side: "left" | "right"
  top: string
  offset: number
  size: string
  opacity: number
  delay: string
  duration: string
}

const icons: Item[] = [
  { Icon: IconBrandLinux, label: "Linux", side: "left", top: "20%", offset: 540, size: "h-14 w-14", opacity: 0.6, delay: "0s", duration: "7s" },
  { Icon: IconBrandPython, label: "Python", side: "left", top: "47%", offset: 450, size: "h-11 w-11", opacity: 0.5, delay: "1.2s", duration: "8s" },
  { Icon: IconBrandGit, label: "Git", side: "left", top: "72%", offset: 540, size: "h-12 w-12", opacity: 0.5, delay: "0.6s", duration: "9s" },
  { Icon: IconBrandDocker, label: "Docker", side: "left", top: "88%", offset: 400, size: "h-10 w-10", opacity: 0.35, delay: "2s", duration: "7.5s" },
  { Icon: IconBrandPostgresql, label: "PostgreSQL", side: "left", top: "15%", offset: 400, size: "h-9 w-9", opacity: 0.3, delay: "1.6s", duration: "8.5s" },
  { Icon: IconBrandRaspberryPi, label: "Raspberry Pi", side: "left", top: "40%", offset: 620, size: "h-8 w-8", opacity: 0.25, delay: "2.4s", duration: "9.5s" },
  { Icon: IconBrandRust, label: "Rust", side: "right", top: "22%", offset: 540, size: "h-14 w-14", opacity: 0.6, delay: "0.8s", duration: "8s" },
  { Icon: IconBrandGolang, label: "Go", side: "right", top: "48%", offset: 450, size: "h-11 w-11", opacity: 0.5, delay: "1.8s", duration: "7s" },
  { Icon: IconBrandArchLinux, label: "Arch Linux", side: "right", top: "70%", offset: 550, size: "h-12 w-12", opacity: 0.5, delay: "0.3s", duration: "9s" },
  { Icon: IconBrandKubernetes, label: "Kubernetes", side: "right", top: "88%", offset: 400, size: "h-10 w-10", opacity: 0.35, delay: "2.2s", duration: "8.5s" },
  { Icon: IconBrandDebian, label: "Debian", side: "right", top: "15%", offset: 400, size: "h-9 w-9", opacity: 0.3, delay: "1.4s", duration: "7.5s" },
  { Icon: IconBrandFirefox, label: "Firefox", side: "right", top: "40%", offset: 620, size: "h-8 w-8", opacity: 0.25, delay: "2.8s", duration: "9.5s" },
]

export default function HeroIcons() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
      {icons.map(({ Icon, label, side, top, offset, size, opacity, delay, duration }) => (
        <Icon
          key={label}
          className={`hero-float absolute text-muted-foreground ${size}`}
          style={{
            top,
            [side]: `calc(50% - ${offset}px)`,
            opacity,
            animationDelay: delay,
            animationDuration: duration,
          }}
        />
      ))}
    </div>
  )
}
