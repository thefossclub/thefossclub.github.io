import type { Metadata } from "next"
import PageHeading from "@/components/sections/page-heading"
import Section from "@/components/sections/section"
import EventCard from "@/components/event-card"
import OCCScrollCard from "@/components/occ-scroll-card"
import { Reveal } from "@/components/motion"
import { IconArrowRight } from "@/components/icons"
import { events } from "@/lib/data"

export const metadata: Metadata = {
  title: "Events | The FOSS Club",
  description: "FOSS Hack, workshops, talks and community calls by The FOSS Club.",
}

export default function EventsPage() {
  const newestFirst = [...events].reverse()

  return (
    <main className="relative min-h-screen overflow-hidden">
      <PageHeading title="Events" intro="Hackathons, workshops, talks and community calls." />

      <Section id="fosshack">
        {/* FOSS Hack pages load their own stylesheet, so this is a plain link (full page load). */}
        <a
          href="/fosshack/"
          className="group mx-auto flex max-w-5xl flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-lg transition-ui hover:border-green-500/40 md:flex-row"
        >
          <div className="relative md:w-1/2">
            <img
              src="/fosshack2026-banner.webp"
              alt="FOSS Hack 2026"
              width={1200}
              height={630}
              className="h-56 w-full object-cover md:h-full"
            />
          </div>
          <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 md:w-1/2">
            <p className="text-sm font-semibold text-green-500">Our flagship hackathon</p>
            <h2 className="text-3xl font-extrabold text-foreground">FOSS Hack</h2>
            <p className="text-muted-foreground">
              A month-long open source hackathon. Build something new, contribute to existing projects and learn from
              mentors. See the 2024, 2025 and 2026 editions.
            </p>
            <span className="inline-flex items-center gap-2 font-semibold text-green-500">
              Explore FOSS Hack
              <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </a>
      </Section>

      <Section id="past-events" title="Past Events">
        <Reveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newestFirst.map((event, index) => (
            <EventCard
              key={event.title}
              title={event.title}
              date={event.date}
              description={event.description}
              image={event.image}
              index={index}
              link={event.link}
            />
          ))}
        </Reveal>
      </Section>

      <Section id="occ" title="Open Community Calls">
        <Reveal>
          <OCCScrollCard />
        </Reveal>
      </Section>
    </main>
  )
}
