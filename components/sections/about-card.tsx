import { Reveal } from "@/components/motion"

export default function AboutCard() {
  return (
    <Reveal className="max-w-full sm:max-w-4xl mx-auto p-4 sm:p-6 md:p-8 rounded-3xl border border-border bg-card shadow-lg">
      <p className="text-base sm:text-lg mb-6 md:mb-8 leading-relaxed text-foreground">
        The FOSS Club is a student community-based group in the{" "}
        <a
          href="https://delhitechnicalcampus.ac.in"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-600 dark:text-green-400 hover:underline font-semibold"
        >
          Delhi Technical Campus
        </a>{" "}
        for enthusiasts focused on contributing to
        <span className="relative mx-2 text-green-500 font-bold group">
          Free and Open Source Software
          <span className="absolute opacity-0 group-hover:opacity-100 bg-gray-900 dark:bg-gray-900 text-xs text-white p-2 rounded -bottom-8 left-0 transition-ui shadow-lg">
            Yes! That&apos;s the full form of FOSS
          </span>
        </span>
        and mentoring students to achieve excellence in various fields of Computer Science.
      </p>

      <h3 className="text-xl sm:text-2xl font-bold mb-4 text-gradient-green-dark">Core Pillars</h3>
      <ul className="space-y-2 sm:space-y-3 md:space-y-4 text-foreground">
        <li className="p-3 md:p-4 bg-primary/10 rounded-2xl border-gradient border-gradient-green shadow-md text-sm sm:text-base">
          <strong className="text-foreground mr-1">Open Source:</strong> The FOSS Club promotes open-source software,
          FOSS philosophy, self-hosting, Linux, and collaborative development.
        </li>
        <li className="p-3 md:p-4 bg-primary/10 rounded-2xl border-gradient border-gradient-green shadow-md text-sm sm:text-base">
          <strong className="text-foreground mr-1">Cyber Security:</strong> The FOSS Club explores ethical hacking, CTFs,
          reverse engineering, digital privacy, OSINT, and cybersecurity research.
        </li>
        <li className="p-3 md:p-4 bg-primary/10 rounded-2xl border-gradient border-gradient-green shadow-md text-sm sm:text-base">
          <strong className="text-foreground mr-1">Hardware:</strong> The FOSS Club will focus on self-hosted systems,
          open hardware, embedded devices, SBCs (like Raspberry Pi and RISC-V boards), firmware hacking, retro
          computing, and all the cool hardware stuff.
        </li>
      </ul>
    </Reveal>
  )
}
