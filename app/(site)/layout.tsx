import type React from "react"
import GridBackground from "@/components/grid-background"

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GridBackground />
      {children}
    </>
  )
}
