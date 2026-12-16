import Link from "next/link"
import OrgContentSection from "@/components/organisation/org-content-section"
import TopicFilter from "@/components/topic-filter"
import { IconExternalLink, IconBrandGithub } from "@/components/icons"

export const metadata = {
  title: "Resources | The FOSS Club",
  description:
    "Free books, courses, documentation, project ideas and practice sites our members recommend for beginners in tech, sorted by topic.",
}

type ResourceItem = {
  type: "book" | "course" | "docs" | "projects" | "practice" | "cheatsheet"
  label: string
  link: string
  authorOrHost?: string
}

const typeLabels: Record<ResourceItem["type"], string> = {
  book: "Book",
  course: "Video course",
  docs: "Documentation",
  projects: "Project ideas",
  practice: "Practice",
  cheatsheet: "Cheatsheet",
}

function ResourceList({ items }: { items: ResourceItem[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-8 border-t border-border sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.link + item.label} className="border-b border-border">
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between gap-4 py-3"
          >
            <span>
              <span className="block font-medium text-foreground transition-ui group-hover:text-primary">
                {item.label}
              </span>
              <span className="block text-small text-muted-foreground">
                {typeLabels[item.type]}
                {item.authorOrHost && ` · ${item.authorOrHost}`}
              </span>
            </span>
            <IconExternalLink className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-ui group-hover:text-primary" />
          </a>
        </li>
      ))}
    </ul>
  )
}

function ResourceGroup({ name, note, items }: { name: string; note?: string; items: ResourceItem[] }) {
  return (
    <div>
      <h3 className="text-h4 text-primary">{name}</h3>
      {note && <p className="mt-1 text-small text-muted-foreground">{note}</p>}
      <div className="mt-4">
        <ResourceList items={items} />
      </div>
    </div>
  )
}

const primaryButton =
  "inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-small font-medium text-primary-foreground transition-ui hover:bg-primary-hover"
const secondaryButton =
  "inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-small font-medium text-foreground transition-ui hover:border-primary/40 hover:text-primary"

const programmingLanguages: { name: string; items: ResourceItem[] }[] = [
  {
    name: "Python",
    items: [
      { type: "book", label: "Python Crash Course", link: "https://nostarch.com/pythoncrashcourse2e", authorOrHost: "by Eric Matthes (No Starch Press)" },
      { type: "course", label: "Python for Everybody Specialization", link: "https://www.coursera.org/specializations/python", authorOrHost: "Coursera (Dr. Chuck)" },
      { type: "course", label: "Python Programming MOOC 2025", link: "https://programming-25.mooc.fi/", authorOrHost: "University of Helsinki" },
      { type: "docs", label: "Official Python 3 Documentation", link: "https://docs.python.org/3/", authorOrHost: "Python Software Foundation" },
      { type: "projects", label: "Python Projects for Beginners", link: "https://realpython.com/projects/python-projects-for-beginners/", authorOrHost: "Real Python" },
      { type: "practice", label: "LeetCode Python Challenges", link: "https://leetcode.com/problemset/all/", authorOrHost: "LeetCode" },
    ],
  },
  {
    name: "JavaScript",
    items: [
      { type: "book", label: "Eloquent JavaScript (Free Online)", link: "https://eloquentjavascript.net/", authorOrHost: "by Marijn Haverbeke" },
      { type: "course", label: "JavaScript — The Complete Guide 2023", link: "https://www.udemy.com/course/javascript-the-complete-guide-2020-beginner-advanced/", authorOrHost: "Maximilian Schwarzmüller" },
      { type: "docs", label: "MDN Web Docs — JavaScript", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", authorOrHost: "Mozilla Developer Network" },
      { type: "projects", label: "40 JavaScript Projects for Beginners", link: "https://www.freecodecamp.org/news/javascript-projects-for-beginners/", authorOrHost: "freeCodeCamp" },
      { type: "practice", label: "JavaScript30 (30 Day Challenge)", link: "https://javascript30.com/", authorOrHost: "by Wes Bos" },
    ],
  },
  {
    name: "Java",
    items: [
      { type: "book", label: "Head First Java", link: "https://www.oreilly.com/library/view/head-first-java/9781492091646/", authorOrHost: "O'Reilly Media" },
      { type: "course", label: "Java Programming Masterclass", link: "https://www.udemy.com/course/java-the-complete-java-developer-course/", authorOrHost: "Tim Buchalka (Udemy)" },
      { type: "docs", label: "Oracle Java Official Tutorials", link: "https://docs.oracle.com/javase/tutorial/", authorOrHost: "Oracle" },
      { type: "projects", label: "Java Projects for Beginners", link: "https://www.programiz.com/java-programming/projects", authorOrHost: "Programiz" },
      { type: "practice", label: "HackerRank Java 10-Day Challenge", link: "https://www.hackerrank.com/domains/tutorials/10-days-of-java", authorOrHost: "HackerRank" },
    ],
  },
  {
    name: "Backend development with Spring Boot and Java",
    items: [
      { type: "book", label: "Learn Microservices with Spring Boot", link: "https://hoclaptrinhdanang.com/downloads/pdf/spring/Learn%20Microservices%20with%20Spring%20Boot.pdf", authorOrHost: "Apress" },
      { type: "course", label: "Spring Boot Tutorial Playlist", link: "https://youtube.com/playlist?list=PLA3GkZPtsafacdBLdd3p1DyRd5FGfr3Ue", authorOrHost: "Engineering Digest" },
      { type: "docs", label: "Spring Boot Official Documentation", link: "https://docs.spring.io/spring-boot/index.html", authorOrHost: "VMware Tanzu" },
      { type: "projects", label: "20+ Open-Source Spring Boot Projects", link: "https://www.javaguides.net/2018/10/free-open-source-projects-using-spring-boot.html", authorOrHost: "JavaGuides" },
      { type: "practice", label: "Coderpad Spring Sandbox", link: "https://coderpad.io/languages/java/spring/", authorOrHost: "Coderpad" },
      { type: "cheatsheet", label: "Spring & Spring Boot Annotations Sheet", link: "https://rameshfadatare.medium.com/spring-and-spring-boot-annotations-cheat-sheet-b99bad0f6963", authorOrHost: "Ramesh Fadatare" },
    ],
  },
  {
    name: "C++",
    items: [
      { type: "book", label: "C++ Primer (5th Edition)", link: "https://www.pearson.com/en-us/subject-catalog/p/c-primer/P200000003259", authorOrHost: "Lippman, Lajoie, Moo" },
      { type: "course", label: "Beginning C++ Programming", link: "https://www.udemy.com/course/beginning-c-plus-plus-programming/", authorOrHost: "Frank Mitropoulos (Udemy)" },
      { type: "docs", label: "Learn C++ (Comprehensive Guide)", link: "https://www.learncpp.com/", authorOrHost: "Alex (learncpp.com)" },
      { type: "projects", label: "C++ Projects for Beginners", link: "https://www.geeksforgeeks.org/c-plus-plus-projects/", authorOrHost: "GeeksforGeeks" },
      { type: "practice", label: "Codeforces Problemset", link: "https://codeforces.com/problemset", authorOrHost: "Codeforces" },
    ],
  },
  {
    name: "C",
    items: [
      { type: "book", label: "Learn C The Hard Way", link: "https://github.com/XWHQSJ/ebooks/blob/master/Cpp/C/Learn%20C%20the%20Hard%20Way.pdf", authorOrHost: "by Zed A. Shaw" },
      { type: "course", label: "C Programming Tutorial for Beginners", link: "https://www.youtube.com/watch?v=KJgsSFOSQv0", authorOrHost: "freeCodeCamp" },
      { type: "docs", label: "TutorialsPoint C Programming Reference", link: "https://www.tutorialspoint.com/cprogramming/index.htm", authorOrHost: "TutorialsPoint" },
      { type: "projects", label: "C Projects with Source Code", link: "https://www.studytonight.com/c-projects/", authorOrHost: "StudyTonight" },
      { type: "practice", label: "HackerRank C Language Domain", link: "https://www.hackerrank.com/domains/c", authorOrHost: "HackerRank" },
    ],
  },
  {
    name: "Go (Golang)",
    items: [
      { type: "book", label: "An Introduction to Programming in Go", link: "https://www.golang-book.com/books/intro", authorOrHost: "by Caleb Doxsey" },
      { type: "course", label: "Learn Go Programming (Full Course)", link: "https://www.youtube.com/watch?v=YS4e4q9oBaU", authorOrHost: "freeCodeCamp" },
      { type: "docs", label: "A Tour of Go (Interactive)", link: "https://go.dev/tour/welcome/1", authorOrHost: "The Go Authors" },
      { type: "projects", label: "Golang Projects on GitHub", link: "https://github.com/topics/golang-projects", authorOrHost: "GitHub Topics" },
      { type: "practice", label: "Exercism Go Track", link: "https://exercism.org/tracks/go", authorOrHost: "Exercism" },
    ],
  },
]

const gameDev3D: { name: string; items: ResourceItem[] }[] = [
  {
    name: "Blender 3D",
    items: [
      { type: "course", label: "Beginner Blender Tutorial (Donut)", link: "https://youtu.be/z-Xl9tGqH14", authorOrHost: "Blender Guru" },
      { type: "course", label: "Blender Beginner Modelling Tutorial", link: "https://youtu.be/Hf2esGA7vCc", authorOrHost: "Blender Guru" },
      { type: "course", label: "Learn 3D Sculpting Playlist", link: "https://www.youtube.com/watch?v=K7AJVx0H3Ec&list=PLn3ukorJv4vvJM7tvjet4PP-LVjJx13oB", authorOrHost: "Grant Abbitt" },
      { type: "course", label: "Hard-Surface Modeling in Blender", link: "https://youtu.be/zxhaCD-Zlfw", authorOrHost: "CG Boost" },
      { type: "course", label: "Modelling a Low-Poly Well", link: "https://youtu.be/QPh8h0hWkg0", authorOrHost: "Grant Abbitt" },
      { type: "course", label: "3D Animation for Beginners", link: "https://youtu.be/CBJp82tlR3M", authorOrHost: "Ryan King Art" },
    ],
  },
  {
    name: "Godot Engine",
    items: [
      { type: "docs", label: "Official Godot Engine Documentation", link: "https://docs.godotengine.org/en/stable/index.html", authorOrHost: "Godot Foundation" },
      { type: "course", label: "Godot Beginner Tutorial", link: "https://youtu.be/LOhfqjmasi0", authorOrHost: "Brackeys" },
      { type: "docs", label: "Getting Started with Godot Docs", link: "https://docs.godotengine.org/en/stable/getting_started/introduction/index.html", authorOrHost: "Godot Docs" },
      { type: "projects", label: "First 2D Game Step-by-Step", link: "https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html", authorOrHost: "Godot Official" },
      { type: "projects", label: "First 3D Game Step-by-Step", link: "https://docs.godotengine.org/en/stable/getting_started/first_3d_game/index.html", authorOrHost: "Godot Official" },
    ],
  },
  {
    name: "Unity and C#",
    items: [
      { type: "docs", label: "Unity Official User Manual", link: "https://docs.unity3d.com/Manual/", authorOrHost: "Unity Technologies" },
      { type: "course", label: "Learn Unity by Making a Game", link: "https://youtu.be/AmGSEH7QcDg", authorOrHost: "Code Monkey" },
      { type: "course", label: "C# Tutorial for Beginners", link: "https://www.youtube.com/watch?v=pReR6Z9rK-o", authorOrHost: "Code Monkey" },
      { type: "docs", label: "Unity Learn Interactive Courses", link: "https://learn.unity.com/", authorOrHost: "Unity Learn" },
      { type: "projects", label: "Beginner Unity Game Projects", link: "https://unitycodemonkey.com/text.php?v=wejUWjCVW94", authorOrHost: "Code Monkey" },
    ],
  },
  {
    name: "Unreal Engine 5 and graphics programming",
    items: [
      { type: "docs", label: "Epic Games UE5 Online Learning", link: "https://dev.epicgames.com/community/unreal-engine/learning", authorOrHost: "Epic Developer Community" },
      { type: "docs", label: "Blueprint Visual Scripting Documentation", link: "https://docs.unrealengine.com/5.0/en-US/blueprints-visual-scripting-in-unreal-engine/", authorOrHost: "Unreal Engine" },
      { type: "course", label: "Unreal Engine 5 Starter Course", link: "https://www.youtube.com/watch?v=k-zMkzmduqI&list=PLKPWwh_viQMGQkQfKKD5lF96efA3_RWt-", authorOrHost: "Smart Poly" },
      { type: "projects", label: "Making a Full Horror Game in UE5", link: "https://youtu.be/fA8ERAgJROs", authorOrHost: "YouTube Tutorial" },
      { type: "course", label: "The Cherno C++ Series (Game Engines & Graphics)", link: "https://www.youtube.com/watch?v=18c3MTX0PK0&list=PLlrATfBNZ98dudnM48yfGUldqGD0S4FFb", authorOrHost: "The Cherno (Highly Recommended)" },
    ],
  },
]

const webDevSections = {
  frontendCore: [
    { type: "course" as const, label: "HTML & CSS Crash Course", link: "https://www.youtube.com/watch?v=HcOc7P5BMi4", authorOrHost: "freeCodeCamp" },
    { type: "projects" as const, label: "HTML & CSS Build Projects Playlist", link: "https://www.youtube.com/playlist?list=PLPppPPmk0i3hZCNmbVtcP1hlwDKOdUFX9", authorOrHost: "YouTube" },
    { type: "course" as const, label: "JavaScript Comprehensive Course", link: "https://www.youtube.com/watch?v=pN6jk0uUrD8&list=PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP", authorOrHost: "Sheryians Coding School" },
    { type: "practice" as const, label: "Frontend Mentor Real-World UI Challenges", link: "https://www.frontendmentor.io/", authorOrHost: "Frontend Mentor" },
    { type: "docs" as const, label: "CSS-Tricks Guides & Almanac", link: "https://css-tricks.com/", authorOrHost: "CSS Tricks" },
    { type: "book" as const, label: "Frontend Developer Handbook (Free)", link: "https://frontendmasters.com/guides/front-end-handbook/2019/", authorOrHost: "Frontend Masters" },
  ],
  frameworks: [
    { type: "docs" as const, label: "React Official Getting Started", link: "https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Client-side_JavaScript_frameworks/React_getting_started", authorOrHost: "MDN Web Docs" },
    { type: "course" as const, label: "Complete React Course", link: "https://www.youtube.com/watch?v=bMknfKXIFA8", authorOrHost: "freeCodeCamp" },
    { type: "projects" as const, label: "React Projects Playlist", link: "https://www.youtube.com/playlist?list=PL6QREj8te1P6wX9m5KnicnDVEucbOPsqR", authorOrHost: "YouTube" },
    { type: "docs" as const, label: "Angular Guide & Tour of Heroes", link: "https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Client-side_JavaScript_frameworks/Angular_getting_started", authorOrHost: "MDN Web Docs" },
    { type: "course" as const, label: "Angular Complete Course", link: "https://www.youtube.com/watch?v=3qBXWUpoPHo", authorOrHost: "freeCodeCamp" },
    { type: "docs" as const, label: "Vue.js Guide & Core Concepts", link: "https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Client-side_JavaScript_frameworks/Vue_getting_started", authorOrHost: "MDN Web Docs" },
    { type: "course" as const, label: "Vue.js Complete Course", link: "https://www.youtube.com/watch?v=1GNsWa_EZdw", authorOrHost: "freeCodeCamp" },
  ],
  backend: [
    { type: "book" as const, label: "Node.js Design Patterns (3rd Ed.)", link: "https://www.packtpub.com/product/nodejs-design-patterns-third-edition/9781839214110", authorOrHost: "Mario Casciaro & Luciano Mammino" },
    { type: "course" as const, label: "The Complete Node.js Developer Course", link: "https://www.udemy.com/course/the-complete-nodejs-developer-course-2/", authorOrHost: "Andrew Mead (Udemy)" },
    { type: "docs" as const, label: "Node.js Official Documentation", link: "https://nodejs.org/en/docs/", authorOrHost: "OpenJS Foundation" },
    { type: "projects" as const, label: "Live API Projects for Practice", link: "https://github.com/krishnaik06/Live-API-Projects-for-Practice", authorOrHost: "Krish Naik" },
    { type: "docs" as const, label: "Express.js Fast & Minimalist Guide", link: "https://expressjs.com/en/starter/installing.html", authorOrHost: "Express.js" },
    { type: "course" as const, label: "The Web Developer Bootcamp", link: "https://www.udemy.com/course/the-web-developer-bootcamp/", authorOrHost: "Colt Steele" },
  ],
}

const specializedDomains: { title: string; id: string; desc: string; items: ResourceItem[] }[] = [
  {
    title: "DevOps",
    id: "devops",
    desc: "Books, roadmaps and tutorials for working with containers, deployment, and cloud infrastructure",
    items: [
      { type: "book", label: "The DevOps Handbook", link: "https://itrevolution.com/product/the-devops-handbook/", authorOrHost: "Gene Kim, Jez Humble, Patrick Debois" },
      { type: "course", label: "DevOps Foundations", link: "https://www.linkedin.com/learning/devops-foundations-2", authorOrHost: "LinkedIn Learning" },
      { type: "docs", label: "DevOps Developer Roadmap", link: "https://roadmap.sh/devops", authorOrHost: "roadmap.sh" },
      { type: "projects", label: "DevOps Hands-on Projects", link: "https://github.com/Abhinav-26/DevOps-Projects", authorOrHost: "GitHub Repository" },
      { type: "practice", label: "Kubernetes Interactive Tutorials", link: "https://kubernetes.io/docs/tutorials/", authorOrHost: "Kubernetes.io" },
    ],
  },
  {
    title: "Low-level programming",
    id: "low-level",
    desc: "Resources for learning computer architecture, operating systems and systems programming",
    items: [
      { type: "book", label: "Computer Systems: A Programmer's Perspective (CS:APP)", link: "https://csapp.cs.cmu.edu/", authorOrHost: "Randal E. Bryant & David R. O'Hallaron" },
      { type: "course", label: "From Nand to Tetris: Building a Computer", link: "https://www.coursera.org/learn/build-a-computer", authorOrHost: "Coursera (Hebrew University)" },
      { type: "docs", label: "OSDev Wiki — Kernel & OS Development", link: "https://wiki.osdev.org/Main_Page", authorOrHost: "OSDev Community" },
      { type: "projects", label: "Build Your Own X (Compiler, OS, Git, DB)", link: "https://github.com/danistefanovic/build-your-own-x", authorOrHost: "Daniel Stefanovic" },
      { type: "practice", label: "Linux From Scratch (LFS)", link: "https://www.linuxfromscratch.org/", authorOrHost: "Gerard Beekmans" },
    ],
  },
  {
    title: "Cybersecurity",
    id: "cybersecurity",
    desc: "Practical guides and training platforms for web security and ethical hacking",
    items: [
      { type: "book", label: "The Web Application Hacker's Handbook", link: "https://www.wiley.com/en-us/The+Web+Application+Hacker%27s+Handbook%3A+Finding+and+Exploiting+Security+Flaws%2C+2nd+Edition-p-9781118026472", authorOrHost: "Dafydd Stuttard & Marcus Pinto" },
      { type: "course", label: "CompTIA Security+ Certification Course", link: "https://www.coursera.org/professional-certificates/comptia-security-plus", authorOrHost: "Coursera" },
      { type: "docs", label: "OWASP Foundation (Top 10 & Cheat Sheets)", link: "https://owasp.org/", authorOrHost: "Open Web Application Security Project" },
      { type: "projects", label: "Cybersecurity Projects for Beginners", link: "https://www.springboard.com/blog/cybersecurity/cyber-security-projects/", authorOrHost: "Springboard" },
      { type: "practice", label: "TryHackMe — Practical Security Challenges", link: "https://tryhackme.com/", authorOrHost: "TryHackMe" },
    ],
  },
  {
    title: "Web3 and blockchain",
    id: "web3",
    desc: "Introductory books, documentation and tutorials for blockchain and smart contracts",
    items: [
      { type: "book", label: "Mastering Ethereum (Free on GitHub)", link: "https://github.com/ethereumbook/ethereumbook", authorOrHost: "Andreas M. Antonopoulos & Gavin Wood" },
      { type: "course", label: "Blockchain Specialization", link: "https://www.coursera.org/specializations/blockchain", authorOrHost: "University at Buffalo & Coursera" },
      { type: "docs", label: "Ethereum.org Developer Portal", link: "https://ethereum.org/en/developers/", authorOrHost: "Ethereum Foundation" },
      { type: "projects", label: "Blockchain Project Ideas for Developers", link: "https://101blockchains.com/blockchain-project-ideas/", authorOrHost: "101 Blockchains" },
      { type: "practice", label: "Solidity by Example", link: "https://solidity-by-example.org/", authorOrHost: "solidity-by-example.org" },
    ],
  },
  {
    title: "Data structures and algorithms",
    id: "dsa",
    desc: "Textbooks, courses and practice problems to build your problem-solving skills",
    items: [
      { type: "book", label: "Introduction to Algorithms (CLRS)", link: "https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/", authorOrHost: "Cormen, Leiserson, Rivest, Stein" },
      { type: "course", label: "Algorithms Specialization", link: "https://www.coursera.org/specializations/algorithms", authorOrHost: "Stanford University (Tim Roughgarden)" },
      { type: "docs", label: "GeeksforGeeks DSA Reference", link: "https://www.geeksforgeeks.org/data-structures/", authorOrHost: "GeeksforGeeks" },
      { type: "projects", label: "Data Structures Practical Projects", link: "https://www.interviewbit.com/blog/data-structures-projects/", authorOrHost: "InterviewBit" },
      { type: "practice", label: "LeetCode Problem Database", link: "https://leetcode.com/", authorOrHost: "LeetCode" },
    ],
  },
]

const quickNavLinks = [
  { name: "Languages", href: "#programming-languages" },
  { name: "Game dev and 3D", href: "#game-development" },
  { name: "Web dev", href: "#web-development" },
  { name: "DevOps", href: "#devops" },
  { name: "Low-level", href: "#low-level" },
  { name: "Cybersecurity", href: "#cybersecurity" },
  { name: "Web3", href: "#web3" },
  { name: "DSA", href: "#dsa" },
]

export default function ResourcesPage() {
  return (
    <main className="relative min-h-screen text-foreground">
      <header id="all-topics" className="scroll-mt-24 pt-28 sm:pt-36 pb-6 sm:pb-8 relative z-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          <h1 className="text-h1 mb-4 text-foreground">Learning resources</h1>
          <p className="max-w-lead text-lead text-muted-foreground">
            Free books, video courses, documentation and project ideas our members recommend for anyone starting
            out in tech, sorted by topic.
          </p>


          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="https://github.com/thefossclub/resources" target="_blank" rel="noopener noreferrer" className={primaryButton}>
              <IconBrandGithub className="h-4 w-4" />
              View on GitHub
            </a>
            <a
              href="https://github.com/thefossclub/resources/issues"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              Suggest a resource
            </a>
            <TopicFilter topics={quickNavLinks} />
          </div>
        </div>
      </header>

      <OrgContentSection
        title="Programming languages"
        description="Books, video courses and practice sites for learning core programming languages"
        id="programming-languages" className="topic-section scroll-mt-24"
      >
        <div className="space-y-10">
          {programmingLanguages.map((lang) => (
            <ResourceGroup key={lang.name} name={lang.name} items={lang.items} />
          ))}
        </div>
      </OrgContentSection>

      <OrgContentSection
        title="Game development and 3D"
        description="3D modelling in Blender, game logic and working with game engines"
        id="game-development" className="topic-section scroll-mt-24"
      >
        <div className="space-y-10">
          {gameDev3D.map((engine) => (
            <ResourceGroup key={engine.name} name={engine.name} items={engine.items} />
          ))}
        </div>
      </OrgContentSection>

      <OrgContentSection
        title="Web development"
        description="Guides and courses for HTML, CSS, JavaScript, frontend frameworks and backend APIs"
        id="web-development" className="topic-section scroll-mt-24"
      >
        <div className="space-y-10">
          <ResourceGroup
            name="Frontend basics (HTML, CSS, JavaScript)"
            note="HTML markup, CSS styling and JavaScript logic for building pages"
            items={webDevSections.frontendCore}
          />
          <ResourceGroup
            name="Frontend frameworks (React, Angular, Vue.js)"
            note="Component libraries for building web applications"
            items={webDevSections.frameworks}
          />
          <ResourceGroup
            name="Backend development (Node.js and Express)"
            note="Server-side JavaScript, building APIs and handling data"
            items={webDevSections.backend}
          />
        </div>
      </OrgContentSection>

      {specializedDomains.map((domain) => (
        <OrgContentSection key={domain.id} title={domain.title} description={domain.desc} id={domain.id} className="topic-section scroll-mt-24">
          <ResourceList items={domain.items} />
        </OrgContentSection>
      ))}

      <OrgContentSection title="How to contribute" id="contribute">
        <p className="max-w-prose text-body text-foreground">
          This list is open source and kept up by members and alumni. If you find a broken link, know a good
          tutorial or want to add a new topic, open a pull request on GitHub.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="https://github.com/thefossclub/resources/blob/main/README.md"
            target="_blank"
            rel="noopener noreferrer"
            className={primaryButton}
          >
            <IconBrandGithub className="h-4 w-4" />
            Edit on GitHub
          </a>
          <Link href="/coc/" className={secondaryButton}>
            Code of Conduct
          </Link>
        </div>
      </OrgContentSection>
    </main>
  )
}
