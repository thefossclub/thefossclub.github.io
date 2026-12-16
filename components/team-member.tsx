interface TeamMemberProps {
  name: string
  role: string
}

export default function TeamMember({ name, role }: TeamMemberProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")

  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/25 bg-primary/10">
        <span className="text-lg font-bold text-primary">{initials}</span>
      </div>
      <h3 className="text-small font-semibold mt-2 text-foreground transition-ui group-hover:text-primary">{name}</h3>
      <p className="text-xs text-muted-foreground">{role}</p>
    </div>
  )
}
