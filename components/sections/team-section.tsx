import TeamMember from "@/components/team-member"
import { IconChevronDown } from "@/components/icons"
import { Mentors, coreTeam } from "@/lib/data"

type Person = { name: string; role: string; color: string; link?: string }

function Group({ title, people, open }: { title: string; people: Person[]; open?: boolean }) {
  return (
    <details open={open} className="group/team mb-8 sm:mb-12">
      <summary className="mb-6 flex cursor-pointer list-none items-center justify-between md:mb-8 [&::-webkit-details-marker]:hidden">
        <h3 className="text-xl sm:text-2xl font-bold text-green-500">{title}</h3>
        <span className="flex items-center gap-2 rounded-full bg-gradient-green px-3 py-1.5 text-xs font-medium text-white sm:px-4 sm:py-2 sm:text-sm">
          <span className="group-open/team:hidden">Expand</span>
          <span className="hidden group-open/team:inline">Collapse</span>
          <IconChevronDown className="h-4 w-4 transition-transform group-open/team:rotate-180" />
        </span>
      </summary>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 md:gap-6 lg:grid-cols-5">
        {people.map((person, index) => (
          <a
            key={person.name}
            href={person.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block h-full w-full rounded-2xl"
          >
            <TeamMember name={person.name} role={person.role} color={person.color} index={index} />
          </a>
        ))}
      </div>
    </details>
  )
}

export default function TeamSection() {
  return (
    <>
      <Group title="Mentors" people={Mentors} />
      <Group title="Core Team" people={coreTeam} open />
    </>
  )
}
