"use client"

import Link from "next/link"
import { IconChevronUp } from "@/components/icons"
import { socials } from "@/lib/socials"

/**
 * Shared footer for every main site page.
 * Contains the FOSS Club branding, social links, quick links, organisation
 * document links, contact info, copyright, and a scroll-to-top button.
 */
export default function SiteFooter() {
  return (
    <footer className="py-8 md:py-12 border-t border-border px-2 sm:px-4 lg:px-8 bg-background relative overflow-hidden">

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-10 md:mb-16 gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-sm">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-white flex items-center justify-center mr-3 glow-effect shadow-lg shadow-green-500/20 rounded-xl overflow-hidden">
                <img
                  src="/LogoFOSS.webp"
                  alt="FC"
                  className="w-14 h-14 object-contain mx-auto"
                />
              </div>
              <h3 className="text-xl font-bold text-foreground tracking-tight">
                The FOSS Club
              </h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Learn, build, and collaborate with fellow open-source
              enthusiasts in a community dedicated to free and open source
              software.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              {socials.map(({ name, href, icon: Icon }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-muted/50 rounded-lg text-muted-foreground shadow-sm transition-ui hover:text-green-500 hover:bg-muted">
                  <Icon className="h-4 w-4" />
                  <span className="sr-only">{name}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 w-full md:w-auto text-left">
            <div className="flex flex-col">
              <h3 className="text-sm font-bold tracking-wider uppercase text-foreground mb-4 relative inline-block after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-6 after:h-0.5 after:bg-green-500 after:rounded-full">
                Quick Links
              </h3>
              <ul className="space-y-3 text-sm">
                <li><Link href="/" className="inline-block text-muted-foreground transition-ui hover:text-green-500">Home</Link></li>
                <li><Link href="/about/" className="inline-block text-muted-foreground transition-ui hover:text-green-500">About</Link></li>
                <li><Link href="/projects/" className="inline-block text-muted-foreground transition-ui hover:text-green-500">Projects</Link></li>
                <li><Link href="/events/" className="inline-block text-muted-foreground transition-ui hover:text-green-500">Events</Link></li>
                <li><Link href="/contact/" className="inline-block text-muted-foreground transition-ui hover:text-green-500">Contact</Link></li>
              </ul>
            </div>
            <div className="flex flex-col">
              <h3 className="text-sm font-bold tracking-wider uppercase text-foreground mb-4 relative inline-block after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-6 after:h-0.5 after:bg-green-500 after:rounded-full">
                Organization
              </h3>
              <ul className="space-y-3 text-sm">
                <li><Link href="/coc/" className="inline-block text-muted-foreground transition-ui hover:text-green-500">Code of Conduct</Link></li>
                <li><Link href="/branding/" className="inline-block text-muted-foreground transition-ui hover:text-green-500">Branding</Link></li>
                <li><Link href="/whitepaper/" className="inline-block text-muted-foreground transition-ui hover:text-green-500">Whitepaper</Link></li>
                <li><Link href="/resources/" className="inline-block text-muted-foreground transition-ui hover:text-green-500">Resources</Link></li>
              </ul>
            </div>
            <div className="flex flex-col col-span-2 md:col-span-1">
              <h3 className="text-sm font-bold tracking-wider uppercase text-foreground mb-4 relative inline-block after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-6 after:h-0.5 after:bg-green-500 after:rounded-full">
                Contact
              </h3>
              <ul className="space-y-3 text-sm">
                <li><Link href="https://linktr.ee/thefossclub" target="_blank" rel="noopener noreferrer" className="inline-block text-muted-foreground transition-ui hover:text-green-500">LinkTree</Link></li>
                <li><Link href="mailto:contact@thefossclub.org" className="inline-block text-muted-foreground transition-ui hover:text-green-500">Email Us</Link></li>
                <li><Link href="https://discord.gg/BgHwhRZg3r" target="_blank" rel="noopener noreferrer" className="inline-block text-muted-foreground transition-ui hover:text-green-500">Discord</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 relative">
          <p className="text-muted-foreground text-xs sm:text-sm text-center md:text-left" suppressHydrationWarning>
            © {new Date().getFullYear()} The FOSS Club. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs sm:text-sm text-center md:text-right pr-0 md:pr-12">
            Made with <span className="text-green-500">💚</span> by open source enthusiasts
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 group bg-muted hover:bg-green-500/10 border border-transparent hover:border-green-500/30 p-2.5 rounded-xl text-foreground hover:text-green-500 transition-ui items-center justify-center"
            aria-label="Back to top"
          >
            <IconChevronUp className="h-4 w-4 transition-ui group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
