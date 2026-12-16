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
        <Reveal className="mx-auto max-w-4xl rounded-3xl border border-border bg-card/95 p-6 shadow-xl sm:p-8 md:p-10">
          <p className="text-center text-base leading-relaxed text-foreground sm:text-lg md:text-xl">
            Drop us an email, or find us on any of the platforms below.
          </p>
          <div className="mt-6 flex justify-center">
            <a
              href={`mailto:${contactEmail}`}
              className="rounded-full bg-primary px-6 py-2 font-semibold text-primary-foreground transition-ui hover:bg-primary-hover active:scale-[0.98]"
            >
              {contactEmail}
            </a>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {links.map(({ name, href, icon: Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-border bg-muted/40 px-4 py-3 font-medium text-foreground transition-ui hover:border-primary/40 hover:text-primary"
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>
    </main>
  )
}
