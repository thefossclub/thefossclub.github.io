import Link from "next/link"
import ScrollIndicator from "@/components/scroll-indicator"
import EventCard from "@/components/event-card"
import ProjectCard from "@/components/project-card"
import Section from "@/components/sections/section"
import { Reveal } from "@/components/motion"
import { IconArrowRight } from "@/components/icons"
import { events, projects } from "@/lib/data"
import { joinLink, socials } from "@/lib/socials"

const heroSocials = socials.filter(({ name }) => ["GitHub", "Discord", "Instagram", "LinkedIn", "Matrix"].includes(name))

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <div className="mt-8 flex justify-center">
      <Link
        href={href}
        className="inline-flex items-center gap-2 rounded-full border border-green-500/40 px-5 py-2.5 font-medium text-green-500 transition-ui hover:bg-green-500/10"
      >
        {children}
        <IconArrowRight className="h-4 w-4" />
      </Link>
    </div>
  )
}

export default function Home() {
  const latestEvents = [...events].reverse().slice(0, 3)
  const featuredProjects = projects.slice(0, 3)

  return (
    <main className="relative min-h-screen overflow-hidden text-black dark:text-white">
      {/* Hero */}
      <section
        id="home"
        className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 pb-28"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <h1 className="mb-6 text-4xl font-bold leading-[1.1] text-gradient-green sm:text-5xl md:text-6xl lg:text-7xl pb-2">
            Welcome to <span className="whitespace-nowrap">The FOSS Club!</span>
          </h1>
          <p className="mb-8 max-w-2xl text-base leading-relaxed text-foreground sm:text-lg md:text-xl">
            We&apos;re a student community at Delhi Technical Campus. We run workshops, talks and hackathons on open
            source, cybersecurity and hardware.{" "}
            <Link href="/about/" className="font-medium text-green-500 underline underline-offset-4 hover:text-green-400">
              Read more about us
            </Link>
            .
          </p>
          <div className="flex flex-col items-center gap-7">
            <ul className="flex items-center gap-7">
              {heroSocials.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="block text-muted-foreground transition-ui hover:text-green-500"
                  >
                    <Icon className="h-7 w-7" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={joinLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 md:px-7 md:py-3.5 bg-gradient-green text-white rounded-full font-semibold text-base md:text-lg shadow-lg shadow-green-500/20 transition-ui hover:opacity-90 active:scale-[0.98]"
            >
              Join Now <IconArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <ScrollIndicator targetSection="events" />
        </div>
      </section>


      {/* Latest events */}
      <Section id="events" title="Latest Events">
        <Reveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestEvents.map((event, index) => (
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
        <MoreLink href="/events/">See all events</MoreLink>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Our Projects">
        <Reveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              link={project.link}
              index={index}
            />
          ))}
        </Reveal>
        <MoreLink href="/projects/">See all projects</MoreLink>
      </Section>

      {/* Join */}
      <Section id="join">
        <Reveal className="mx-auto max-w-3xl rounded-3xl border border-border bg-card/95 p-6 text-center shadow-xl sm:p-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gradient-green pb-2">Want to join?</h2>
          <p className="mt-4 text-base sm:text-lg text-foreground">
            Anyone curious about open source is welcome, no experience needed.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={joinLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-green px-6 py-3 font-medium text-white shadow-lg shadow-green-500/20 transition-ui hover:opacity-90"
            >
              Join the community <IconArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact/"
              className="inline-flex items-center rounded-full border border-border px-6 py-3 font-medium text-foreground transition-ui hover:border-green-500/40 hover:text-green-500"
            >
              Contact us
            </Link>
          </div>
        </Reveal>
      </Section>
    </main>
  )
}
