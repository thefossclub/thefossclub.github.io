import Link from "next/link"
import { fosshackEditions } from "@/lib/fosshack-data"

// Small row of links to every FOSS Hack edition, shown at the top of each edition page.
export default function EditionLinks({ activeYear }: { activeYear: number }) {
  return (
    <nav aria-label="FOSS Hack editions" className="flex flex-wrap items-center justify-center gap-2 text-sm">
      <Link
        href="/fosshack/"
        className="rounded-full border border-foreground/15 px-3 py-1.5 font-medium text-foreground/70 transition hover:border-accent-light-green hover:text-accent-light-green"
      >
        All editions
      </Link>
      {fosshackEditions.map(({ year }) => (
        <Link
          key={year}
          href={`/fosshack/${year}/`}
          aria-current={year === activeYear ? "page" : undefined}
          className={`rounded-full px-3 py-1.5 font-semibold transition ${
            year === activeYear
              ? "bg-accent-light-green text-background"
              : "border border-foreground/15 text-foreground/70 hover:border-accent-light-green hover:text-accent-light-green"
          }`}
        >
          {year}
        </Link>
      ))}
    </nav>
  )
}
