import type { Metadata } from "next"
import PageHeading from "@/components/sections/page-heading"
import Section from "@/components/sections/section"
import ProjectCard from "@/components/project-card"
import ResourcesPreview from "@/components/sections/resources-preview"
import CardRow from "@/components/sections/card-row"
import { Reveal } from "@/components/motion"
import { featuredProjects, projects } from "@/lib/data"

const featureProjectLink =
  "https://github.com/thefossclub/thefossclub.github.io/issues/new?template=feature-project.yml"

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
      <Section id="featured" title="Featured Projects">
        <p className="mx-auto -mt-4 mb-10 max-w-lead text-center text-lead text-muted-foreground">
          Built something open source?{" "}
          <a
            href={featureProjectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline underline-offset-4 transition-ui hover:text-primary-hover"
          >
            Get your project listed here
          </a>
          .
        </p>
        <Reveal>
          <CardRow seeAllHref={featureProjectLink} seeAllLabel="Feature your project" largeCards>
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                link={project.link}
                image={project.image}
                liveLink={project.liveLink}
                index={index}
              />
            ))}
          </CardRow>
        </Reveal>
      </Section>
      <Section id="resources" title="Learning Resources">
        <ResourcesPreview />
      </Section>
    </main>
  )
}
