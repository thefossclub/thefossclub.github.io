import type { Metadata } from "next"
import PageHeading from "@/components/sections/page-heading"
import Section from "@/components/sections/section"
import ProjectCard from "@/components/project-card"
import ScrollingTools from "@/components/scrolling-tools"
import { Reveal } from "@/components/motion"
import { projects, tools } from "@/lib/data"

export const metadata: Metadata = {
  title: "Projects | The FOSS Club",
  description: "Open source projects built by members of The FOSS Club, and the tools we love.",
}

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <PageHeading title="Our Projects" intro="Open source projects built by our members." />
      <Section>
        <Reveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              link={project.link}
              index={index}
            />
          ))}
        </Reveal>
      </Section>
      <Section id="tools" title="Open Source Tools We Love">
        <ScrollingTools tools={tools} />
      </Section>
    </main>
  )
}
