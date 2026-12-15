import type { Metadata } from "next"
import PageHeading from "@/components/sections/page-heading"
import Section from "@/components/sections/section"
import AboutCard from "@/components/sections/about-card"
import TeamSection from "@/components/sections/team-section"
import FaqSection from "@/components/sections/faq-section"
import Timeline from "@/components/timeline"
import { timelineEvents } from "@/lib/data"

export const metadata: Metadata = {
  title: "About | The FOSS Club",
  description: "Who we are, the people behind The FOSS Club, and answers to common questions.",
}

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <PageHeading title="About Us" />
      <Section>
        <AboutCard />
      </Section>
      <Section id="timeline" title="Our Timeline">
        <Timeline events={timelineEvents} />
      </Section>
      <Section id="team" title="Our Team">
        <TeamSection />
      </Section>
      <Section id="faq" title="Frequently Asked Questions">
        <FaqSection />
      </Section>
    </main>
  )
}
