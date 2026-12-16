import type React from "react"

interface OrgContentSectionProps {
  title: string
  description?: string
  id?: string
  children: React.ReactNode
  className?: string
}

export default function OrgContentSection({
  title,
  description,
  id,
  children,
  className = "",
}: OrgContentSectionProps) {
  return (
    <section
      id={id}
      className={`py-5 sm:py-7 relative z-10 px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <div className="container mx-auto max-w-5xl">
        <div className="mb-5 sm:mb-6">
          <h2 className="text-h2 text-foreground">
            {title}
          </h2>
          {description && (
            <p className="mt-1.5 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  )
}
