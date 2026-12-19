import { ArrowRight, BookText, Check, ChevronDown, LayoutGrid } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { academyPath, academyPhases, firstRideTrack, type AcademyRef } from '@/content/academy'
import { coreModules, getLesson, lessonPath, moduleMinutes, nextLesson, trackLessonPath } from '@/content/curriculum'
import { cn } from '@/lib/cn'
import { hours } from '@/lib/duration'
import { useProgress } from '@/lib/progress/store'

const refKey = (s: AcademyRef) => `${s.moduleId}/${s.lessonId}`
const trackKeys = new Set(firstRideTrack.lessons.map(refKey))
const trackMinutes = firstRideTrack.lessons.reduce((n, s) => n + (getLesson(s.moduleId, s.lessonId)?.lesson.durationMinutes ?? 0), 0)
const coreMinutes = coreModules.reduce((n, m) => n + moduleMinutes(m), 0)

/** One clear next step, then the path: only the current phase is open. */
export default function LearnPage() {
  const { lessons } = useProgress()
  const isDone = (m: string, l: string) => !!lessons[`${m}/${l}`]?.completedAt
  const upNext = nextLesson(isDone)
  const completed = Object.keys(lessons).filter((k) => lessons[k]?.completedAt)
  const started = completed.length > 0
  const pathDone = academyPath.filter((s) => isDone(s.moduleId, s.lessonId)).length

  // The short track is offered until it is finished, or until the learner has gone their own way along the full path.
  const trackNext = firstRideTrack.lessons.find((s) => !isDone(s.moduleId, s.lessonId))
  const trackDone = firstRideTrack.lessons.filter((s) => isDone(s.moduleId, s.lessonId)).length
  const onTrack = !!trackNext && completed.every((k) => trackKeys.has(k))
  const trackLesson = trackNext && getLesson(trackNext.moduleId, trackNext.lessonId)?.lesson

  const { hash } = useLocation()
  const hashPhase = hash.replace(/^#phase-/, '')
  useEffect(() => {
    const el = hash ? document.getElementById(hash.slice(1)) : null
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [hash])

  return (
    <Container className="max-w-4xl py-10 sm:py-14">
      <SectionHeading as="h1" title="Learn to ride" description="One lesson at a time, at your own pace. Free, with no sign-up." />

      {onTrack && trackLesson && trackNext ? (
        <section aria-labelledby="track-title" data-first-ride-track className="mt-8 rounded-2xl border border-ignition-500/40 bg-gradient-to-br from-ignition-950/70 to-surface p-5 sm:p-8">
          <p className="text-sm font-medium text-ignition-400">{trackDone > 0 ? `${trackDone} of ${firstRideTrack.lessons.length} lessons done` : 'New to riding? Start here'}</p>
          <h2 id="track-title" className="mt-1 text-2xl font-semibold text-ink sm:text-3xl">
            {firstRideTrack.title}
          </h2>
          <p className="mt-2 text-ink-muted">
            {firstRideTrack.goal} {firstRideTrack.lessons.length} lessons, {hours(trackMinutes)}.
          </p>
          <ol className="mt-5 grid gap-x-6 gap-y-1 sm:grid-cols-2">
            {firstRideTrack.lessons.map((s, i) => {
              const done = isDone(s.moduleId, s.lessonId)
              return (
                <li key={refKey(s)}>
                  <Link to={trackLessonPath(s.moduleId, s.lessonId)} className="flex min-h-10 items-center gap-3 text-sm text-ink-muted hover:text-ink">
                    <StepMark n={i + 1} done={done} current={s === trackNext} />
                    <span className={cn(s === trackNext && 'font-medium text-ink')}>{getLesson(s.moduleId, s.lessonId)?.lesson.title}</span>
                  </Link>
                </li>
              )
            })}
          </ol>
          <Link
            to={trackLessonPath(trackNext.moduleId, trackNext.lessonId)}
            data-next-lesson
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-ignition-500 px-6 font-medium text-bg hover:bg-ignition-400"
          >
            {trackDone > 0 ? `Continue: ${trackLesson.title}` : 'Start the first lesson'} <ArrowRight className="size-4 shrink-0" aria-hidden />
          </Link>
          <p className="mt-4 text-sm text-ink-subtle">{firstRideTrack.practise}</p>
        </section>
      ) : (
        upNext && (
          <Link
            to={upNext.path}
            data-next-lesson
            className="group mt-8 flex flex-col gap-4 rounded-2xl border border-ignition-500/40 bg-gradient-to-br from-ignition-950/70 to-surface p-5 transition-colors hover:border-ignition-500/70 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <span>
              <span className="block text-sm font-medium text-ignition-400">{started ? 'Continue where you left off' : 'Start here'}</span>
              <span className="mt-1 block text-2xl font-semibold text-ink">{upNext.lesson.title}</span>
              <span className="mt-1 block text-sm text-ink-muted">
                {upNext.place.title} · lesson {upNext.place.step} of {upNext.place.of} · {upNext.lesson.durationMinutes} min
              </span>
            </span>
            <span className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-xl bg-ignition-500 px-6 font-medium text-bg group-hover:bg-ignition-400 sm:self-auto">
              Continue <ArrowRight className="size-4" aria-hidden />
            </span>
          </Link>
        )
      )}

      <div id="course" className="mt-14 flex scroll-mt-24 flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-ink">The full course</h2>
          <p className="mt-1 text-sm text-ink-muted">
            {academyPhases.length} phases, {hours(coreMinutes)} in all. Follow the order, or open any lesson.
          </p>
        </div>
        {pathDone > 0 && (
          <p className="tabular text-sm text-ink-muted">
            {pathDone} of {academyPath.length} lessons done
          </p>
        )}
      </div>

      <ol className="mt-5 space-y-2">
        {academyPhases.map((phase, i) => {
          const done = phase.lessons.filter((s) => isDone(s.moduleId, s.lessonId)).length
          const complete = done === phase.lessons.length
          const current = !onTrack && upNext?.place.phaseId === phase.id
          return (
            <li key={phase.id} id={`phase-${phase.id}`} className="scroll-mt-24">
              <details key={`${phase.id}-${hashPhase === phase.id}`} open={current || hashPhase === phase.id} className={cn('group rounded-2xl border bg-surface', current ? 'border-line-strong' : 'border-line')}>
                <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 rounded-2xl px-4 py-3 hover:bg-surface-raised sm:px-5 [&::-webkit-details-marker]:hidden">
                  <StepMark n={i + 1} done={complete} current={current} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display font-semibold text-ink">{phase.title}</span>
                    {done > 0 && !complete && <ProgressBar value={done} max={phase.lessons.length} label={`${phase.title}: ${done} of ${phase.lessons.length} lessons done`} className="mt-2 max-w-40" />}
                  </span>
                  <span className="tabular shrink-0 text-sm text-ink-subtle">{done > 0 ? `${done} of ${phase.lessons.length}` : `${phase.lessons.length} lessons`}</span>
                  <ChevronDown className="size-4 shrink-0 text-ink-subtle transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <div className="px-4 pb-5 sm:pr-5 sm:pl-16">
                  <p className="text-sm text-ink-muted">{phase.goal}</p>
                  <p className="mt-1 text-sm text-ink-subtle">Where to practise: {phase.practise}</p>
                  <ol className="mt-3 grid gap-x-6 sm:grid-cols-2">
                    {phase.lessons.map((s) => {
                      const lessonDone = isDone(s.moduleId, s.lessonId)
                      return (
                        <li key={refKey(s)}>
                          <Link to={lessonPath(s.moduleId, s.lessonId)} className="flex min-h-10 items-center gap-2.5 text-sm text-ink-muted hover:text-ink">
                            {lessonDone ? <Check className="size-4 shrink-0 text-ok-400" aria-label="Done" /> : <span className="mx-[5px] size-1.5 shrink-0 rounded-full bg-line-strong" aria-hidden />}
                            {getLesson(s.moduleId, s.lessonId)?.lesson.title ?? s.lessonId}
                          </Link>
                        </li>
                      )
                    })}
                  </ol>
                </div>
              </details>
            </li>
          )
        })}
      </ol>

      <nav aria-label="Other ways to learn" className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
        <Link to="/learn/topics" className="inline-flex min-h-10 items-center gap-2 text-ink-muted hover:text-ink">
          <LayoutGrid className="size-4 text-ignition-400" aria-hidden /> Browse by topic
        </Link>
        <Link to="/glossary" className="inline-flex min-h-10 items-center gap-2 text-ink-muted hover:text-ink">
          <BookText className="size-4 text-ignition-400" aria-hidden /> Glossary of riding terms
        </Link>
      </nav>
    </Container>
  )
}

function StepMark({ n, done, current }: { n: number; done: boolean; current: boolean }) {
  return (
    <span
      className={cn(
        'tabular flex size-7 shrink-0 items-center justify-center rounded-full border font-mono text-xs',
        done ? 'border-ok-500/40 bg-ok-950 text-ok-400' : current ? 'border-ignition-500 bg-ignition-950 text-ignition-300' : 'border-line-strong text-ink-muted',
      )}
    >
      {done ? <Check className="size-3.5" aria-label="Done" /> : n}
    </span>
  )
}
