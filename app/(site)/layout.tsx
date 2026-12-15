import type React from "react"
import GridBackground from "@/components/grid-background"
import SiteFooter from "@/components/site-footer"

// Shared layout for the main site pages. The navbar lives in the root layout,
// so FOSS Hack pages get it too.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GridBackground />
      {children}
      <SiteFooter />
    </>
  )
}
