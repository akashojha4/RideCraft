import { useState } from 'react'
import { DiagramFrame, DiagramLabel } from '@/components/anatomy/DiagramFrame'
import { RearView } from '@/components/handling/RearView'
import { TopBike } from '@/components/handling/TopBike'
import { useLoopTime } from '@/components/handling/useLoopTime'
import { PlaybackControls } from '@/components/simulation/PlaybackControls'
import { Readout } from '@/components/simulation/Readouts'
import { cn } from '@/lib/cn'
import { G } from '@/lib/mechanics/braking'

/*
 * What a locked wheel does, seen from above: an ILLUSTRATION of the kind of motion, not a
 * simulation (the riding simulators move in a straight line only and can't show a slide or
 * a fall). Distances and times are not to scale.
 *
 *  - Squeezed progressively: both tyres keep rolling, so the front can still steer and the
 *    rider keeps balancing with small steering corrections.
 *  - Front grabbed: the front wheel stops turning and slides. A sliding tyre can't steer, and
 *    a motorcycle is balanced by steering, so it starts to fall — leaving a straight skid mark
 *    from the front tyre.
 *  - Rear stamped: the lightly loaded rear wheel locks and slides. A sliding tyre can't resist
 *    sideways forces, so the rear swings out of line (it wants to overtake the front), leaving
 *    a curving skid mark.
 */

type Case = 'rolling' | 'front' | 'rear'

const V0 = 40 / 3.6
const K = 22
const START_X = 50
const LANE_Y = 104
/** Distance from the bike's drawing origin to the front / rear contact patches, m (the bike is drawn 1.6× scale). */
const FRONT_L = 0.75 * 1.6
const REAR_L = 0.68 * 1.6
const LOCK_AT = 0.25

const cases: Record<Case, { label: string; decel: number; title: string }> = {
  rolling: { label: 'Squeezed progressively', decel: 0.7 * G, title: 'Both wheels rolling' },
  front: { label: 'Front brake grabbed', decel: 0.5 * G, title: 'Front wheel locked' },
  rear: { label: 'Rear brake stamped', decel: 0.35 * G, title: 'Rear wheel locked' },
}

const rad = (d: number) => (d * Math.PI) / 180

export default function WheelLock() {
  const [which, setWhich] = useState<Case>('rolling')
  const c = cases[which]
  const stopT = V0 / c.decel
  const { clock, t } = useLoopTime(stopT, 2)

  const travelled = (time: number) => {
    const u = Math.min(time, stopT)
    return V0 * u - 0.5 * c.decel * u * u
  }
  const locked = which !== 'rolling' && t >= LOCK_AT
  const since = (time: number) => Math.max(0, Math.min(time, stopT) - LOCK_AT)
  /** Rear: yaw grows once the wheel slides (degrees). */
  const yawAt = (time: number) => (which === 'rear' ? 30 * (since(time) / (stopT - LOCK_AT)) ** 1.5 : 0)
  /** Front: the fall (lean, degrees) grows once the steering is lost. */
  const leanAt = (time: number) => (which === 'front' ? Math.min(60, 70 * since(time) ** 2) : 0)
  /** Progressive: tiny steering corrections that keep the balance. */
  const steer = which === 'rolling' ? 3 * Math.sin(t * 7) : which === 'front' && locked ? 10 * Math.sin(t * 9) : 0

  // Pose: the front contact patch runs along the lane centre; the bike yaws about it.
  const pose = (time: number) => {
    const heading = 90 + yawAt(time)
    const front = { x: START_X + (travelled(time) + FRONT_L) * K, y: LANE_Y }
    const origin = { x: front.x - FRONT_L * K * Math.sin(rad(heading)), y: front.y + FRONT_L * K * Math.cos(rad(heading)) }
    const rear = { x: origin.x - REAR_L * K * Math.sin(rad(heading)), y: origin.y + REAR_L * K * Math.cos(rad(heading)) }
    return { heading, front, origin, rear }
  }
  const now = pose(t)
  const lean = leanAt(t)

  // Skid mark from the locked wheel, from the moment it locked to now.
  const skid = (() => {
    if (!locked) return ''
    const pts: string[] = []
    for (let u = LOCK_AT; u <= Math.min(t, stopT); u += 0.02) {
      const p = pose(u)
      const w = which === 'front' ? p.front : p.rear
      pts.push(`${w.x.toFixed(1)},${w.y.toFixed(1)}`)
    }
    return pts.length > 1 ? `M${pts.join(' L')}` : ''
  })()

  const fell = which === 'front' && lean >= 60
  const status = {
    rolling: 'Squeezed on progressively, the brakes never ask for more grip than the tyres have, so both wheels keep rolling. A rolling front tyre can still steer, and the rider keeps the motorcycle balanced with small steering corrections all the way to the stop.',
    front:
      'Grabbed, the front brake asked for more grip than the front tyre could give, so the wheel stopped turning and slid. A sliding front tyre can’t steer — and a motorcycle stays upright by steering — so the handlebar flaps uselessly and the motorcycle starts to fall. In real riding this usually ends in a fall within a second. Prevent it: squeeze progressively, and practise hard braking only under supervision.',
    rear: 'Stamped, the pedal locked the rear wheel: under braking the rear tyre carries little load, so it locks easily. A sliding tyre can’t resist sideways forces, so the rear starts to swing out of line, as if it wanted to overtake the front. Prevent it: press the pedal smoothly, and use the front brake for most of the stopping.',
  }[which]

  return (
    <DiagramFrame
      stage={
        <div className="relative">
          <svg viewBox="0 0 520 190" className="w-full" role="img" aria-label={`Top view: ${c.title.toLowerCase()}${fell ? ', the motorcycle has fallen' : ''}`}>
            {/* Road */}
            <rect x={0} y={LANE_Y - 52} width={520} height={104} className="fill-surface-overlay" />
            <line x1={0} x2={520} y1={LANE_Y - 52} y2={LANE_Y - 52} strokeWidth={2} className="stroke-line-strong" />
            <line x1={0} x2={520} y1={LANE_Y + 52} y2={LANE_Y + 52} strokeWidth={2} strokeDasharray="14 12" className="stroke-line-strong" />
            {skid && <path d={skid} fill="none" strokeWidth={4} strokeLinecap="round" className="stroke-danger-400/80" />}
            <g opacity={fell ? 0.6 : 1}>
              <TopBike x={now.origin.x} y={now.origin.y} scale={K * 1.6} heading={now.heading} steer={steer} />
            </g>
            {locked && (
              <circle cx={which === 'front' ? now.front.x : now.rear.x} cy={which === 'front' ? now.front.y : now.rear.y} r={13} strokeWidth={3} className="fill-danger-500/45 stroke-danger-400" />
            )}
            <DiagramLabel x={510} y={22} anchor="end">Illustration · not to scale</DiagramLabel>
            <DiagramLabel x={10} y={22}>{`${c.title}${locked ? (which === 'front' ? ' · steering lost' : ' · rear swinging out') : ''}`}</DiagramLabel>
          </svg>
          {which === 'front' && (
            <svg viewBox="0 0 120 130" className="absolute right-2 bottom-2 w-24 rounded-xl border border-line bg-surface/80 sm:w-28" role="img" aria-label={`Rear view: leaning ${lean.toFixed(0)} degrees`}>
              <line x1={0} x2={120} y1={118} y2={118} strokeWidth={1} className="stroke-line-strong" />
              <RearView x={60} y={118} scale={62} lean={lean} />
              <text x={6} y={14} className={cn('font-mono text-[10px]', lean > 5 ? 'fill-danger-400' : 'fill-ink-muted')}>
                {lean > 5 ? 'falling' : 'upright'}
              </text>
            </svg>
          )}
        </div>
      }
      controls={
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="How the brakes are applied" className="flex flex-wrap gap-1.5">
              {(Object.keys(cases) as Case[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={which === k}
                  onClick={() => {
                    setWhich(k)
                    clock.reset()
                    clock.play()
                  }}
                  className={cn('h-8 rounded-lg border px-3 text-sm transition-colors', which === k ? (k === 'rolling' ? 'border-ok-500/50 bg-ok-950 text-ok-300' : 'border-danger-500/50 bg-danger-950 text-danger-300') : 'border-line text-ink-muted hover:text-ink')}
                >
                  {cases[k].label}
                </button>
              ))}
            </div>
            <PlaybackControls clock={clock} />
          </div>
          <dl className="grid grid-cols-3 gap-4">
            <Readout label="Front wheel" value={which === 'front' && locked ? 'Locked, sliding' : 'Rolling'} tone={which === 'front' && locked ? 'danger' : 'ok'} />
            <Readout label="Rear wheel" value={which === 'rear' && locked ? 'Locked, sliding' : 'Rolling'} tone={which === 'rear' && locked ? 'danger' : 'ok'} />
            <Readout label="Steering" value={which === 'front' && locked ? 'Lost' : 'Works'} tone={which === 'front' && locked ? 'danger' : 'ok'} />
          </dl>
        </>
      }
      status={status}
    />
  )
}
