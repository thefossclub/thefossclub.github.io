export default function PageHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="relative z-10 pt-32 pb-6 px-4 text-center">
      <h1 className="text-h1 text-foreground">{title}</h1>
      {intro && <p className="mx-auto mt-4 max-w-lead text-lead text-muted-foreground">{intro}</p>}
    </header>
  )
}
