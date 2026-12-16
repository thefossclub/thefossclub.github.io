import type React from "react"

interface OrgCardProps {
  children: React.ReactNode
  className?: string
}

export default function OrgCard({ children, className = "" }: OrgCardProps) {
  return (
    <div
      className={`w-full p-5 sm:p-7 md:p-8 rounded-3xl border border-border bg-card/85 shadow-md ${className}`}
    >
      {children}
    </div>
  )
}
