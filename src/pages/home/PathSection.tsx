import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const stages = [
  { title: 'Learn the essentials', text: 'Six short lessons: the controls, your kit, getting on, the clutch, moving off and stopping.', to: '/learn', link: 'See the lessons' },
  { title: 'Practise in the cockpit', text: 'Ride from the rider’s seat with a guide beside you. Stall as often as you need to.', to: '/practise', link: 'See how to practise' },
  { title: 'Build towards the road', text: 'Turning, hills, emergency stops, traffic and night riding, one phase at a time.', to: '/learn#course', link: 'See the full course' },
]

/** The whole course in three steps; the detail lives on Learn. */
export function PathSection() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading title="From zero to ready for real practice" description="You don’t need to know anything about motorcycles to begin." />
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {stages.map((s, i) => (
            <li key={s.title} className="border-t border-line-strong pt-5">
              <p className="tabular font-mono text-sm text-ignition-400">{i + 1}</p>
              <h3 className="mt-2 text-xl font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{s.text}</p>
              <Link to={s.to} className="mt-4 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-ignition-400 hover:text-ignition-300">
                {s.link} <ArrowRight className="size-4" aria-hidden />
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
