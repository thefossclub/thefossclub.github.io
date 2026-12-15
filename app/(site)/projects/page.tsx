import type { Metadata } from "next"
import PageHeading from "@/components/sections/page-heading"
import Section from "@/components/sections/section"
import ProjectCard from "@/components/project-card"
import ResourcesPreview from "@/components/sections/resources-preview"
import { Reveal } from "@/components/motion"
import { projects } from "@/lib/data"

export const metadata: Metadata = {
  title: "Projects | The FOSS Club",
  description: "Open source projects built by members of The FOSS Club, and resources to learn from.",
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
      <Section id="resources" title="Learning Resources">
        <ResourcesPreview />
      </Section>
    </main>
  )
}
