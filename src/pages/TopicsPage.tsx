import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { moduleMinutes, visibleModules } from '@/content/curriculum'
import { hours } from '@/lib/duration'
import { useProgress } from '@/lib/progress/store'

/** Every lesson by subject, for someone who knows what they are looking for. */
export default function TopicsPage() {
  const { lessons } = useProgress()
  return (
    <Container className="py-10 sm:py-14">
      <Link to="/learn" className="mb-6 inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden /> Back to your path
      </Link>
      <SectionHeading as="h1" title="Browse by topic" description="Looking for something specific? Every lesson, grouped by subject." />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {visibleModules.map((m) => {
          const done = m.lessons.filter((l) => lessons[`${m.id}/${l.id}`]?.completedAt).length
          return (
            <li key={m.id}>
              <Link to={`/learn/${m.id}`} className="block h-full">
                <Card interactive className="flex h-full flex-col gap-3 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-lg font-semibold text-ink">{m.title}</h2>
                    {m.optional && <Badge>Optional</Badge>}
                  </div>
                  <p className="flex-1 text-ink-muted">{m.description}</p>
                  <p className="flex items-center justify-between text-sm text-ink-subtle">
                    <span>
                      {m.lessons.length} lessons · {hours(moduleMinutes(m))}
                      {done > 0 && (
                        <span className="text-ok-400" data-module-done>
                          {' '}
                          · {done} done
                        </span>
                      )}
                    </span>
                    <ArrowRight className="size-4 text-ignition-400" aria-hidden />
                  </p>
                </Card>
              </Link>
            </li>
          )
        })}
      </ul>
    </Container>
  )
}
