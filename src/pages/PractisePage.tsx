import { ArrowRight, ClipboardCheck, Gauge, Motorbike, Signpost, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { catalog } from '@/config/catalog'

const ways: { icon: LucideIcon; title: string; when: string; text: string; to: string }[] = [
  { icon: Gauge, title: 'Simulators', when: 'To learn one control', text: `Start the engine, find the biting point, change gear, ride and stop. ${catalog.simulators} simulators, easiest first.`, to: '/simulators' },
  { icon: Signpost, title: 'Scenarios', when: 'To make better decisions', text: `${catalog.scenarios} situations from real roads. Choose what to do, then see why it was safe or not.`, to: '/scenarios' },
  { icon: Motorbike, title: 'Challenges', when: 'When you have an instructor', text: 'Yard exercises to rehearse here first, then repeat on a real motorcycle.', to: '/challenges' },
  { icon: ClipboardCheck, title: 'Pre-ride checklist', when: 'Before every ride', text: 'A five-minute walk around the motorcycle, to use on your phone beside it.', to: '/checklist' },
]

/** One door to everything hands-on, each with when to use it. */
export default function PractisePage() {
  return (
    <Container className="max-w-5xl py-10 sm:py-14">
      <SectionHeading as="h1" title="Practise" description="Make your mistakes here first, where they cost nothing." />

      <Link
        to="/simulators/cockpit"
        className="group mt-8 flex flex-col gap-5 rounded-2xl border border-ignition-500/40 bg-gradient-to-br from-ignition-950/70 to-surface p-5 transition-colors hover:border-ignition-500/70 sm:flex-row sm:items-center sm:justify-between sm:p-8"
      >
        <span className="max-w-xl">
          <span className="block text-sm font-medium text-ignition-400">Best place to start</span>
          <span className="mt-1 block font-display text-2xl font-semibold text-ink sm:text-3xl">Rider cockpit</span>
          <span className="mt-2 block text-ink-muted">Sit in the rider’s seat and move off, change gear and stop. A guide tells you what to do, one step at a time.</span>
        </span>
        <span className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-xl bg-ignition-500 px-6 font-medium text-bg group-hover:bg-ignition-400 sm:self-auto">
          Start riding <ArrowRight className="size-4" aria-hidden />
        </span>
      </Link>

      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {ways.map((w) => (
          <li key={w.to}>
            <Link to={w.to} className="block h-full">
              <Card interactive className="flex h-full gap-4 p-5 sm:p-6">
                <w.icon className="mt-1 size-5 shrink-0 text-ignition-400" aria-hidden />
                <div>
                  <h2 className="text-lg font-semibold text-ink">{w.title}</h2>
                  <p className="text-sm text-ignition-300">{w.when}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{w.text}</p>
                </div>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  )
}
