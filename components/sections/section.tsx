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
    <section id={id} className="scroll-mt-24 py-10 sm:py-16 relative z-10 px-2 sm:px-4 lg:px-8">
      <div className="container mx-auto">
        {title && (
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-10 md:mb-12 text-center text-gradient-green">{title}</h2>
        )}
        {children}
      </div>
    </section>
  )
}
