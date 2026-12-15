import Link from "next/link"
import { Reveal } from "@/components/motion"
import { IconArrowRight } from "@/components/icons"

// A short look at the /resources page. Each card jumps to its section there.
const categories = [
  { title: "Programming Languages", id: "programming-languages", desc: "Books, courses and practice sites for core languages." },
  { title: "Web Development", id: "web-development", desc: "HTML, CSS, JavaScript, frameworks and backend APIs." },
  { title: "Game Development and 3D", id: "game-development", desc: "Blender, game logic and game engines." },
  { title: "Cybersecurity", id: "cybersecurity", desc: "Web security and ethical hacking practice." },
  { title: "DevOps", id: "devops", desc: "Containers, deployment and cloud infrastructure." },
  { title: "Low-Level Programming", id: "low-level", desc: "Computer architecture, operating systems and systems code." },
  { title: "Data Structures and Algorithms", id: "dsa", desc: "Textbooks, courses and practice problems." },
  { title: "Web3 and Blockchain", id: "web3", desc: "Blockchain and smart contract basics." },
]

export default function ResourcesPreview() {
  return (
    <>
      <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-base sm:text-lg text-muted-foreground">
        Free books, courses and practice sites our members recommend, sorted by topic.
      </p>
      <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/resources/#${category.id}`}
            className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-ui hover:border-green-500/40"
          >
            <h3 className="font-semibold text-foreground transition-ui group-hover:text-green-500">{category.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{category.desc}</p>
          </Link>
        ))}
      </Reveal>
      <div className="mt-8 flex justify-center">
        <Link
          href="/resources/"
          className="inline-flex items-center gap-2 rounded-full border border-green-500/40 px-5 py-2.5 font-medium text-green-500 transition-ui hover:bg-green-500/10"
        >
          See all resources
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </>
  )
}
