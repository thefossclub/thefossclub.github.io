import Link from "next/link"
import { socials } from "@/lib/socials"

const columns = [
  {
    title: "Club",
    links: [
      { name: "About", href: "/about/" },
      { name: "Events", href: "/events/" },
      { name: "Projects", href: "/projects/" },
      { name: "Contact", href: "/contact/" },
    ],
  },
  {
    title: "Docs",
    links: [
      { name: "Code of Conduct", href: "/coc/" },
      { name: "Branding", href: "/branding/" },
      { name: "Whitepaper", href: "/whitepaper/" },
      { name: "Resources", href: "/resources/" },
    ],
  },
]

export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border bg-background px-4 pt-8 pb-6 sm:px-6 md:pt-14 lg:px-8">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:gap-12 md:text-left">
          <div className="flex max-w-sm flex-col items-center md:items-start">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-paper">
                <img src="/LogoFOSS.webp" alt="" width={36} height={36} className="h-9 w-9 object-contain" />
              </span>
              <span className="text-lg font-bold text-foreground">The FOSS Club</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              A student community at Delhi Technical Campus for free and open source software.
            </p>
            <ul className="mt-5 flex flex-wrap items-center justify-center gap-5 md:justify-start">
              {socials.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="block text-muted-foreground transition-ui hover:text-primary"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-12 sm:gap-16">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-small font-semibold text-foreground">{column.title}</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-muted-foreground transition-ui hover:text-primary">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center gap-1 border-t border-border pt-5 text-center text-xs text-muted-foreground sm:flex-row sm:justify-between sm:text-sm md:mt-10">
          <p>© {new Date().getFullYear()} The FOSS Club</p>
          <p>
            Made by{" "}
            <a
              href="https://github.com/thefossclub/thefossclub.github.io"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary transition-ui hover:text-primary-hover"
            >
              The FOSS Club Volunteers
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
