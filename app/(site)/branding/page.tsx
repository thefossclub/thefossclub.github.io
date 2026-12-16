import OrgContentSection from "@/components/organisation/org-content-section"
import { IconDownload } from "@/components/icons"

export const metadata = {
  title: "Branding | The FOSS Club",
  description:
    "The FOSS Club branding guidelines: logo files, color codes, typography and downloadable assets.",
}

const logoRules = [
  "Leave enough breathing room around the logo so it stays easy to recognize.",
  "Do not stretch, squeeze or rotate the logo out of proportion.",
  "Avoid placing the logo on busy or low-contrast backgrounds.",
  "Keep the original colors intact whenever possible.",
  "Use the highest resolution file available for print.",
]

const colors = [
  { name: "Primary green", token: "--color-primary", swatch: "bg-primary", light: "#15803D", dark: "#22B34F" },
  { name: "Background", token: "--color-background", swatch: "bg-background", light: "#FAFAFA", dark: "#000000" },
  { name: "Card", token: "--color-card", swatch: "bg-card", light: "#FFFFFF", dark: "#09090B" },
  { name: "Muted", token: "--color-muted", swatch: "bg-muted", light: "#F4F4F5", dark: "#18181B" },
  { name: "Border", token: "--color-border", swatch: "bg-border", light: "#E4E4E7", dark: "#27272A" },
  { name: "Text", token: "--color-foreground", swatch: "bg-foreground", light: "#18181B", dark: "#FAFAFA" },
  { name: "Secondary text", token: "--color-muted-foreground", swatch: "bg-muted-foreground", light: "#52525B", dark: "#A1A1AA" },
]

const typeSamples = [
  { label: "Display, hero only", sample: "The FOSS Club", className: "text-display text-foreground" },
  { label: "Heading 1, page titles", sample: "Code of Conduct", className: "text-h1 text-foreground" },
  { label: "Heading 2, section titles", sample: "Latest Events", className: "text-h2 text-foreground" },
  { label: "Heading 3, card and subsection titles", sample: "Unlocking TUX: Linux Installation Party", className: "text-h3 text-foreground" },
  {
    label: "Lead, intros under titles",
    sample: "Hackathons, workshops, talks and community calls.",
    className: "text-lead text-muted-foreground",
  },
  {
    label: "Body",
    sample:
      "We help students learn, build and share open source software together. Our workshops and events focus on programming, cybersecurity and open hardware.",
    className: "text-body text-foreground",
  },
  {
    label: "Code and terminal, system monospace",
    sample: "git clone https://github.com/thefossclub/thefossclub.github.io.git",
    className: "font-mono text-small text-foreground break-all",
  },
]

const brandAssets = [
  {
    name: "Club logo",
    filename: "LogoFOSS.webp",
    href: "/LogoFOSS.webp",
    format: "WebP",
    desc: "The primary square logo with the terminal FOSS emblem.",
  },
  {
    name: "Banner for dark backgrounds",
    filename: "The FOSS Club Logo Dark.webp",
    href: "/The%20FOSS%20Club%20Logo%20Dark.webp",
    format: "WebP",
    desc: "Horizontal banner with the club name, for slides and dark posters.",
  },
  {
    name: "Small icon",
    filename: "LogoFOSS-small.webp",
    href: "/LogoFOSS-small.webp",
    format: "WebP",
    desc: "Compact icon for avatars, headers and social profiles.",
  },
  {
    name: "Favicon",
    filename: "FOSS.ico",
    href: "/FOSS.ico",
    format: "ICO",
    desc: "Icon for browser tabs and bookmarks.",
  },
]

function LogoOn({ theme, label, note }: { theme: "light" | "dark"; label: string; note: string }) {
  return (
    <figure className={`${theme} flex flex-col items-center gap-4 rounded-2xl border border-border bg-background p-8`}>
      <div className="flex h-24 w-24 items-center justify-center rounded-xl border border-border bg-paper p-2">
        <img src="/LogoFOSS.webp" alt={`The FOSS Club logo on a ${theme} background`} className="h-20 w-20 object-contain" />
      </div>
      <figcaption className="text-center">
        <span className="block text-sm font-medium text-foreground">{label}</span>
        <span className="block text-sm text-muted-foreground">{note}</span>
      </figcaption>
    </figure>
  )
}

export default function BrandingPage() {
  return (
    <main className="relative min-h-screen text-foreground">
      <section className="pt-28 sm:pt-36 pb-6 sm:pb-8 relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          <h1 className="text-h1 mb-4 text-foreground">
            Branding and Assets
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
            Logo files, colors and fonts for event posters, slides, websites and anything else made for the
            club, so it all looks like it came from the same place.
          </p>
        </div>
      </section>

      <OrgContentSection title="Logo" description="Keep the white tile behind the logo on every background." id="logo">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <LogoOn theme="dark" label="Dark background" note="The white tile keeps the emblem readable" />
          <LogoOn theme="light" label="Light background" note="A thin border separates the tile from the page" />
        </div>
        <ul className="mt-8 list-disc space-y-2 pl-6 marker:text-primary text-base text-foreground">
          {logoRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </OrgContentSection>

      <OrgContentSection
        title="Colors"
        description="The same values the website uses. Green is the only accent, everything else is neutral."
        id="colors"
      >
        <div className="hidden grid-cols-[1fr_8rem_8rem] gap-4 border-b border-border pb-2 text-sm text-muted-foreground sm:grid">
          <span>Color</span>
          <span>Light theme</span>
          <span>Dark theme</span>
        </div>
        <ul>
          {colors.map((color) => (
            <li
              key={color.token}
              className="grid grid-cols-2 items-center gap-x-4 gap-y-3 border-b border-border py-4 sm:grid-cols-[1fr_8rem_8rem]"
            >
              <div className="col-span-2 sm:col-span-1">
                <span className="block font-medium text-foreground">{color.name}</span>
                <code className="text-sm text-muted-foreground">{color.token}</code>
              </div>
              {(["light", "dark"] as const).map((theme) => (
                <div key={theme} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`${theme} h-8 w-8 shrink-0 rounded-lg border border-foreground/10 ${color.swatch}`}
                  />
                  <span className="sr-only">{theme} theme</span>
                  <code className="text-sm tabular-nums text-foreground">{color[theme]}</code>
                </div>
              ))}
            </li>
          ))}
        </ul>
      </OrgContentSection>

      <OrgContentSection title="Typography" description="Inter for everything we write, a monospace font for code. Sizes come from the type tokens in tokens.css." id="typography">
        <dl className="divide-y divide-border border-y border-border">
          {typeSamples.map((item) => (
            <div key={item.label} className="py-5">
              <dt className="mb-2 text-sm text-muted-foreground">{item.label}</dt>
              <dd className={item.className}>{item.sample}</dd>
            </div>
          ))}
        </dl>
      </OrgContentSection>

      <OrgContentSection title="Downloads" description="Official logo files and icons." id="downloads">
        <ul className="divide-y divide-border border-y border-border">
          {brandAssets.map((asset) => (
            <li key={asset.filename} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <div>
                <span className="block font-medium text-foreground">{asset.name}</span>
                <p className="text-sm text-muted-foreground">{asset.desc}</p>
                <span className="mt-1 block font-mono text-sm text-muted-foreground">
                  {asset.format} · {asset.filename}
                </span>
              </div>
              <a
                href={asset.href}
                download={asset.filename}
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-ui hover:border-primary/40 hover:text-primary sm:self-center"
              >
                <IconDownload className="h-4 w-4" />
                Download
              </a>
            </li>
          ))}
        </ul>
      </OrgContentSection>
    </main>
  )
}
