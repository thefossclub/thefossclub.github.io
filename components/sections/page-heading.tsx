// Top of every inner page. Leaves room for the fixed navbar.
export default function PageHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="relative z-10 pt-32 pb-6 px-4 text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gradient-green pb-2">{title}</h1>
      {intro && <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground">{intro}</p>}
    </header>
  )
}
