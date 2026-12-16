import PdfViewer from "@/components/pdf-viewer"
import { IconCalendar, IconDownload, IconExternalLink, IconFileText, IconGitBranch, IconUser } from "@/components/icons"

export const metadata = {
  title: "Whitepaper | The FOSS Club",
  description:
    "The official FOSS Club Whitepaper by Vaibhav Pratap Singh — principles, the four freedoms of software, core focus areas, ideology, vision, and membership at Delhi Technical Campus.",
}

const pdfUrl = "https://raw.githubusercontent.com/thefossclub/whitepaper/main/whitepaper.pdf"

export default function WhitepaperPage() {
  return (
    <main className="relative min-h-screen text-foreground">
      {/* Document Provenance: Official FOSS Club Whitepaper authored by founder Vaibhav Pratap Singh */}
      <section className="pt-28 sm:pt-36 pb-6 sm:pb-8 relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 text-foreground tracking-tight">
            The FOSS Club Whitepaper
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-4xl mb-6">
            The official whitepaper of The FOSS Club at Delhi Technical Campus. This document outlines
            our core principles, why open source matters for engineers, our technical focus areas,
            and how our student community works together.
          </p>

          {/* Provenance Metadata: Author attribution, publication chronology, and campus origin */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 p-4 sm:p-5 rounded-2xl bg-card/90 border border-border/80 text-xs sm:text-sm shadow-sm mb-6">
            <div className="flex items-center gap-2.5">
              <IconUser className="w-4 h-4 text-primary flex-shrink-0" />
              <div>
                <span className="block text-muted-foreground text-[11px] uppercase tracking-wider">Author</span>
                <span className="font-semibold text-foreground">Vaibhav Pratap Singh</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <IconCalendar className="w-4 h-4 text-primary flex-shrink-0" />
              <div>
                <span className="block text-muted-foreground text-[11px] uppercase tracking-wider">First Published</span>
                <span className="font-semibold text-foreground">10-10-23</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <IconGitBranch className="w-4 h-4 text-primary flex-shrink-0" />
              <div>
                <span className="block text-muted-foreground text-[11px] uppercase tracking-wider">Last Updated</span>
                <span className="font-semibold text-foreground">22-04-2025</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <IconFileText className="w-4 h-4 text-primary flex-shrink-0" />
              <div>
                <span className="block text-muted-foreground text-[11px] uppercase tracking-wider">Campus</span>
                <span className="font-semibold text-foreground">Delhi Technical Campus</span>
              </div>
            </div>
          </div>

          {/* Primary Artifact Downloads: Canonical PDF export, upstream git repository, and LaTeX source */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/thefossclub/whitepaper/raw/main/whitepaper.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-primary text-primary-foreground hover:opacity-95 transition-ui"
            >
              <IconDownload className="w-4 h-4" />
              <span>Download PDF</span>
            </a>

            <a
              href="https://github.com/thefossclub/whitepaper"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-border/80 bg-card hover:border-primary/40 text-foreground transition-ui"
            >
              <IconExternalLink className="w-4 h-4" />
              <span>GitHub Repository</span>
            </a>

            <a
              href="https://github.com/thefossclub/whitepaper/blob/main/main.tex"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-border/80 bg-card hover:border-primary/40 text-muted-foreground hover:text-foreground transition-ui"
            >
              <IconFileText className="w-4 h-4" />
              <span>LaTeX Source (main.tex)</span>
            </a>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 pb-16 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          <PdfViewer url={pdfUrl} title="The FOSS Club Whitepaper" />
        </div>
      </section>
    </main>
  )
}
