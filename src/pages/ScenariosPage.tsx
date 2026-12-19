import { ArrowRight, CircleCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { Disclosure } from '@/components/ui/Disclosure'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { progressiveGroups } from '@/content/academy'
import { scenarios } from '@/content/scenarios'
import { progressiveScenarios } from '@/content/scenarios/progressive'
import { useProgress } from '@/lib/progress/store'

/** The harder versions are listed once, under their event, instead of again in the main grid. */
const harder = new Set(progressiveScenarios.map((s) => s.id))
const everyday = scenarios.filter((s) => !harder.has(s.id))

export default function ScenariosPage() {
  const solved = Object.keys(useProgress().scenariosSolved)
  return (
    <Container className="py-14 sm:py-20">
      <SectionHeading
        as="h1"
        title="Decide what to do — then see what happens"
        description="Everyday situations from real roads. Choose what you would do, then see why one choice is safe and another isn’t."
      />
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
        <p className="tabular font-mono" data-solved>
          {solved.length} of {scenarios.length} solved
        </p>
        <p>Drawn for left-hand traffic, as in India and the UK. The physics is the same everywhere.</p>
      </div>
      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {everyday.map((s) => (
          <StaggerItem key={s.id}>
            <Link to={`/scenarios/${s.id}`} className="block h-full">
              <Card interactive className="flex h-full flex-col gap-3 p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-subtle">Scenario {s.number}</span>
                  {solved.includes(s.id) && (
                    <span className="flex items-center gap-1 text-xs text-ok-400">
                      <CircleCheck className="size-3.5" aria-hidden /> Solved
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-semibold text-ink">{s.title}</h2>
                <p className="flex-1 text-sm text-ink-muted">{s.summary}</p>
                <span className="flex items-center gap-1.5 text-sm font-medium text-ignition-400">
                  Start <ArrowRight className="size-4" aria-hidden />
                </span>
              </Card>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>

      <SectionHeading
        className="mt-20"
        as="h2"
        title="Ready for harder ones?"
        description="The same events with less time, less grip or someone close behind. This is for judgement, not a licence to try them on the road."
      />
      <div className="mt-8 grid gap-2">
        {progressiveGroups.map((g) => (
          <Disclosure key={g.id} title={g.title} hint={`${g.stages.length} levels`}>
            <ol className="mt-3 grid gap-3 sm:grid-cols-3">
              {g.stages.map((s) => (
                <li key={s.level} className="rounded-xl border border-line bg-bg p-3">
                  <span className="flex items-center justify-between gap-2">
                    <Badge>{s.level}</Badge>
                    {s.scenarioId && solved.includes(s.scenarioId) && <CircleCheck className="size-4 text-ok-400" aria-label="Solved" />}
                  </span>
                  <p className="mt-2 text-sm font-medium text-ink">{s.title}</p>
                  <p className="mt-1 text-xs text-ink-muted">{s.happening}</p>
                  {s.scenarioId ? (
                    <Link to={`/scenarios/${s.scenarioId}`} className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-ignition-400">
                      Play it <ArrowRight className="size-3" aria-hidden />
                    </Link>
                  ) : (
                    <p className="mt-2 text-xs text-ink-subtle">Thinking prompt — not a live drill.</p>
                  )}
                </li>
              ))}
            </ol>
          </Disclosure>
        ))}
      </div>
    </Container>
  )
}
