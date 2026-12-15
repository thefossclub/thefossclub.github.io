import Link from "next/link"
import EventCard from "@/components/event-card"
import ProjectCard from "@/components/project-card"
import Section from "@/components/sections/section"
import HeroIcons from "@/components/sections/hero-icons"
import CardRow from "@/components/sections/card-row"
import { Reveal } from "@/components/motion"
import { IconArrowRight } from "@/components/icons"
import { events, projects } from "@/lib/data"
import { joinLink, socials } from "@/lib/socials"

const heroSocials = socials.filter(({ name }) => ["GitHub", "Discord", "Instagram", "LinkedIn", "Matrix"].includes(name))


export default function Home() {
  const latestEvents = [...events].reverse().slice(0, 5)
  const featuredProjects = projects.slice(0, 5)

  return (
    <main className="relative min-h-screen overflow-hidden text-black dark:text-white">
      {/* Hero */}
      <section
        id="home"
        className="relative z-10 flex min-h-[85vh] items-center justify-center overflow-hidden px-4 pt-28 pb-16"
      >
        <HeroIcons />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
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
                    <Icon className="h-6 w-6" />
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
      </section>


      {/* Latest events */}
      <Section id="events" title="Latest Events">
        <Reveal>
          <CardRow seeAllHref="/events/" seeAllLabel="See all events">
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
          </CardRow>
        </Reveal>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Our Projects">
        <Reveal>
          <CardRow seeAllHref="/projects/" seeAllLabel="See all projects">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              link={project.link}
              index={index}
            />
          ))}
          </CardRow>
        </Reveal>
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
