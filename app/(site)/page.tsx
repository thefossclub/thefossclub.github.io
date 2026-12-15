import Link from "next/link"
import HeroSphere from "@/components/hero-sphere"
import ScrollIndicator from "@/components/scroll-indicator"
import EventCard from "@/components/event-card"
import ProjectCard from "@/components/project-card"
import Section from "@/components/sections/section"
import { Reveal } from "@/components/motion"
import { IconArrowRight } from "@/components/icons"
import { events, projects } from "@/lib/data"
import { joinLink } from "@/lib/socials"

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
        className="relative h-screen flex items-center justify-center overflow-hidden z-10 px-2 sm:px-4 lg:px-8"
      >
        <div className="absolute inset-0 flex items-center justify-center hidden md:flex">
          <HeroSphere />
        </div>

        <div className="container mx-auto z-10 flex flex-col md:flex-row items-center justify-between px-2 sm:px-4 lg:px-8">
          <div className="w-full md:w-1/2 text-center md:text-left mb-8 md:mb-0 px-2 sm:px-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gradient-green">
              Welcome to The FOSS Club!
            </h1>
            <p className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 text-foreground leading-relaxed max-w-xl mx-auto md:mx-0">
              We&apos;re a student community at Delhi Technical Campus. We run workshops, talks and hackathons on open
              source, cybersecurity and hardware.{" "}
              <Link href="/about/" className="font-medium text-green-500 underline underline-offset-4 hover:text-green-400">
                Read more about us
              </Link>
              .
            </p>
            <a
              href={joinLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 md:px-6 md:py-3 bg-gradient-green text-white rounded-full font-medium text-base md:text-lg shadow-lg shadow-green-500/20 transition-ui hover:opacity-90 active:scale-[0.98]"
            >
              Join Now <IconArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
            </a>
          </div>

          <div className="w-full md:w-1/2 mt-8 md:mt-0 relative px-2 sm:px-4">
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 mx-auto">
              <div
                className="absolute inset-0 rounded-full shadow-xl shadow-green-400/30 overflow-hidden"
                style={{
                  // Use #17a54b as the main highlight color
                  background: 'radial-gradient(circle, #17a54b 0%, rgba(15, 100, 50, 1) 100%)',
                }}
              >
                {/* Static Metallic Sheen - Adjusted angle */}
                <div className="absolute inset-0" style={{ background: 'linear-gradient(120deg, rgba(255,255,255,0.15) 0%, transparent 50%)' }}></div>

                {/* Wafer Pattern Overlay */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `
                      repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.4) 0, rgba(0, 0, 0, 0.4) 15px, transparent 15px, transparent 30px),
                      repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.4) 0, rgba(0, 0, 0, 0.4) 15px, transparent 15px, transparent 30px),
                      repeating-linear-gradient(0deg, rgba(20, 80, 45, 0.6) 0, rgba(20, 80, 45, 0.6) 1px, transparent 1px, transparent 5px),
                      repeating-linear-gradient(90deg, rgba(20, 80, 45, 0.6) 0, rgba(20, 80, 45, 0.6) 1px, transparent 1px, transparent 5px)
                    `,
                    backgroundSize: '30px 30px, 30px 30px, 5px 5px, 5px 5px',
                  }}
                ></div>
                {/* Refined Edge - Subtle dark inner shadow */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.2)'
                  }}
                ></div>
              </div>
              {/* Text container */}
              <div className="absolute inset-0 flex items-center justify-center text-center p-6 z-10"> {/* Restored padding */}
                {/* Restored text size */}
                <h2 className="text-2xl md:text-3xl font-bold leading-tight text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.6)]">
                  Free & Open Source and Hacker Culture at DTC
                </h2>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <ScrollIndicator targetSection="events" color="#FFFFFF" />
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
