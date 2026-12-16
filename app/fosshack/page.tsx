import Image from "next/image"
import Link from "next/link"
import { fosshackEditions } from "@/lib/fosshack-data"
import { IconCalendarEvent } from "@/components/icons"

export default function FosshackPage() {
  return (
    <main className="relative min-h-screen overflow-hidden px-5 pb-20 pt-32 text-foreground sm:px-8">
      <section className="mx-auto mb-16 max-w-3xl text-center">
        <h1 className="text-6xl font-bold tracking-tight sm:text-8xl">
          FOSS Hack<span className="text-primary">.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-foreground/65 sm:text-2xl">
          Three editions. Thousands of hackers. A growing community building in the open.
        </p>
      </section>
      <section id="editions" className="mx-auto max-w-6xl scroll-mt-24">
        <div className="grid gap-6 md:grid-cols-3">
          {fosshackEditions.map((edition, index) => (
            <Link
              key={edition.year}
              href={`/fosshack/${edition.year}`}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-background/85 transition duration-300 hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={edition.image}
                  alt={`FOSS Hack ${edition.year}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority={index === 2}
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
                <span className="absolute bottom-2 left-5 text-6xl font-bold tracking-tight text-foreground">{edition.year}</span>
                <div className="absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-background to-transparent" />
                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs font-medium text-white">{edition.edition}</span>
              </div>
              <div className="flex flex-1 flex-col p-6 pt-3">
                <div className="flex items-center gap-2 text-sm text-foreground/55">
                  <IconCalendarEvent className="h-4 w-4 text-primary" />
                  {edition.date} <span className="text-foreground/30">/</span> {edition.mode}
                </div>
                <p className="mt-4 flex-1 leading-relaxed text-foreground/70">{edition.description}</p>
                {edition.stats && (
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-foreground/10 pt-4 text-sm">
                    {edition.stats.slice(0, 2).map((stat) => (
                      <span key={stat.label}><strong className="text-foreground">{stat.value}</strong> <span className="text-foreground/50">{stat.label.toLowerCase()}</span></span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>
      <footer className="mx-auto mt-20 max-w-6xl border-t border-foreground/10 pt-6 text-sm text-foreground/55">
        <div className="flex flex-col justify-between gap-3 sm:flex-row">
          <span>FOSS Hack by The FOSS Club</span>
          <a href="/" className="hover:text-foreground">The FOSS Club Home</a>
        </div>
      </footer>
    </main>
  )
}
