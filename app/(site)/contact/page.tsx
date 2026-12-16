import type { Metadata } from "next"
import PageHeading from "@/components/sections/page-heading"
import Section from "@/components/sections/section"
import { Reveal } from "@/components/motion"
import { IconBrandLinktree, IconBrandWhatsapp } from "@/components/icons"
import { contactEmail, joinLink, socials } from "@/lib/socials"

export const metadata: Metadata = {
  title: "Contact | The FOSS Club",
  description: "Get in touch with The FOSS Club by email or on social media.",
}

const links = [
  ...socials,
  { name: "WhatsApp community", href: joinLink, icon: IconBrandWhatsapp },
  { name: "LinkTree", href: "https://linktr.ee/thefossclub", icon: IconBrandLinktree },
]

export default function ContactPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <PageHeading title="Get in Touch" intro="Have questions, ideas, or just want to collaborate?" />
      <Section>
        <Reveal>
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card px-6 py-8 text-center sm:px-10">
            <p className="text-base leading-relaxed text-foreground sm:text-lg">
              Drop us an email, or find us on any of the platforms below.
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="mt-6 inline-block rounded-full bg-primary px-6 py-2.5 font-semibold text-primary-foreground transition-ui hover:bg-primary-hover active:scale-[0.98]"
            >
              {contactEmail}
            </a>
            <ul className="mt-8 grid grid-cols-1 gap-x-8 text-left sm:grid-cols-2 lg:grid-cols-3">
              {links.map(({ name, href, icon: Icon }) => (
                <li key={name} className="border-b border-border">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 py-3.5 font-medium text-foreground transition-ui hover:text-primary"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-muted-foreground" />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Section>
    </main>
  )
}
