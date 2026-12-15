import { Reveal } from "@/components/motion"
import { IconChevronDown } from "@/components/icons"

const faqs = [
  {
    q: "What is FOSS?",
    a: "FOSS stands for Free and Open Source Software. It refers to software that is freely available for use, modification, and distribution.",
  },
  {
    q: "How can I join the FOSS Club?",
    a: 'You can join our club by filling out the application form in the "Join" section of our website. We welcome students of all skill levels who are interested in open source software.',
  },
  {
    q: "Do I need programming experience to join?",
    a: "No, you don't need prior programming experience to join. We welcome members with diverse backgrounds and skill levels. Our club provides learning opportunities for beginners as well as advanced developers.",
  },
  {
    q: "How often does the club meet?",
    a: "We typically have weekly meetings during the academic year. The schedule is posted on our website and social media channels at the beginning of each semester.",
  },
]

export default function FaqSection() {
  return (
    <Reveal className="max-w-full sm:max-w-4xl mx-auto space-y-2 sm:space-y-4 md:space-y-6">
      {faqs.map((faq) => (
        <div key={faq.q} className="rounded-3xl overflow-hidden border border-border bg-card shadow-md">
          <details className="group">
            <summary className="flex items-center justify-between p-4 md:p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <h3 className="text-lg sm:text-xl font-semibold text-foreground">{faq.q}</h3>
              <IconChevronDown className="h-5 w-5 shrink-0 text-green-500 transition-transform duration-200 ease-smooth group-open:rotate-180" />
            </summary>
            <div className="p-4 md:p-6 pt-0 border-t border-border text-sm sm:text-base">
              <p className="text-muted-foreground">{faq.a}</p>
            </div>
          </details>
        </div>
      ))}
    </Reveal>
  )
}
