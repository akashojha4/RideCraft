import { CircleCheck, Compass } from 'lucide-react'
import { useState } from 'react'
import { cockpitLevels, getCockpitScenario, levelOfScenario } from '@/content/scenarios/cockpit'
import type { CockpitScenario } from '@/content/scenarios/cockpit/types'
import { cn } from '@/lib/cn'
import { useProgress } from '@/lib/progress/store'

/** Choose what to ride: one level at a time, with finished situations ticked. */
export function SituationPicker({ currentId, onPick, onExplore }: { currentId?: string; onPick: (sc: CockpitScenario) => void; onExplore: () => void }) {
  const { exercisesPassed } = useProgress()
  const [levelId, setLevelId] = useState(() => (currentId ? levelOfScenario(currentId) : cockpitLevels[0]).id)
  const level = cockpitLevels.find((l) => l.id === levelId) ?? cockpitLevels[0]
  return (
    <div id="scenario-picker" role="group" aria-label="Choose a situation" className="space-y-4 rounded-2xl border border-line bg-surface p-4 shadow-card sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Level" className="flex rounded-xl border border-line bg-bg p-1">
          {cockpitLevels.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={l.id === level.id}
              onClick={() => setLevelId(l.id)}
              className={cn('min-h-10 rounded-lg px-3 text-sm font-medium sm:px-4', l.id === level.id ? 'bg-surface-overlay text-ink' : 'text-ink-muted hover:text-ink')}
            >
              {l.title}
            </button>
          ))}
        </div>
        <button type="button" aria-pressed={!currentId} onClick={onExplore} className="flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm text-ink-muted hover:bg-surface-raised hover:text-ink">
          <Compass className="size-4" aria-hidden /> Ride freely, no guide
        </button>
      </div>
      <p className="text-sm text-ink-muted">{level.description}</p>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {level.ids
          .map((id) => getCockpitScenario(id))
          .filter((sc): sc is CockpitScenario => !!sc)
          .map((sc) => (
            <li key={sc.id}>
              <button
                type="button"
                aria-pressed={currentId === sc.id}
                title={sc.summary}
                onClick={() => onPick(sc)}
                className={cn(
                  'flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border px-4 py-2 text-left text-sm',
                  currentId === sc.id ? 'border-coolant-500/60 bg-coolant-950 text-coolant-200' : 'border-line text-ink hover:border-line-strong hover:bg-surface-raised',
                )}
              >
                {sc.title}
                {exercisesPassed[`cockpit/${sc.id}`] && <CircleCheck className="size-4 shrink-0 text-ok-400" aria-label="Done" />}
              </button>
            </li>
          ))}
      </ul>
    </div>
  )
}
