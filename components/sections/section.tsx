import type React from "react"

export default function Section({
  id,
  title,
  children,
}: {
  id?: string
  title?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24 py-(--space-section) relative z-10 px-2 sm:px-4 lg:px-8">
      <div className="container mx-auto">
        {title && (
          <h2 className="text-h2 mb-(--space-title) text-center text-foreground">{title}</h2>
        )}
        {children}
      </div>
    </section>
  )
}
