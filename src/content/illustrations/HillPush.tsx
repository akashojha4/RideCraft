import { useEffect, useRef, useState } from 'react'
import { DiagramFrame, DiagramLabel } from '@/components/anatomy/DiagramFrame'
import { Readout } from '@/components/simulation/Readouts'
import { BikeSilhouette } from '@/components/mechanics/BikeSilhouette'
import { polyline as line, solveRider } from '@/lib/mechanics/rider'
import { MASS, resistance } from '@/lib/mechanics/powertrain'
import { PULL_RPM as RPM, pushAt } from './gearTrade.data'
import { cn } from '@/lib/cn'
import { GROUND, motoTypes } from './motorcycleTypes.data'

/*
 * Lesson "Why gears exist": the hill test. A motorcycle (with or without a pillion) on a slope, with
 * the push the gear can give at the rear tyre against the force holding it back. Every number comes
 * from the simulator's own physics (lib/mechanics/powertrain.ts), the same model the cockpit runs:
 *   push   = (full-throttle engine torque − internal friction) × overall ratio × drivetrain efficiency ÷ tyre radius
 *   needed = gravity along the slope + rolling resistance, for the motorcycle, rider and pillion, moving slowly
 * The engine is held at a typical pull-away 4,000 RPM with the throttle wide open. The slope is drawn
 * steeper than real so it reads at a glance; the numbers use the true gradient.
 */

const PILLION = 70
const CREEP = 0.5 // m/s: "just moving", so rolling resistance counts
const HILLS = [
  { id: 'flat', label: 'Flat', grade: 0 },
  { id: 'gentle', label: '5 % hill', grade: 0.05 },
  { id: 'steep', label: '12 % hill', grade: 0.12 },
] as const
const DRAW_STEEPER = 1.6

const neededFor = (grade: number, pillion: boolean) => resistance(CREEP, grade, MASS + (pillion ? PILLION : 0))

const bike = motoTypes.find((t) => t.id === 'standard')!
const rider = solveRider(bike)
// Pillion: on the rear of the seat, feet on the pillion pegs, hands at the rider's waist.
const pillionPose = { hip: { x: 332, y: 96 }, foot: { x: 324, y: 168 }, hand: { x: 296, y: 78 } }
const pillionBody = solveRider(pillionPose, { armExtension: 0.85 })

const N_TO_PX = 0.24 // arrow length per newton
const PX_PER_M = 175 // drawing scale: the wheelbase (~230 px) is about 1.3 m
const OFF_SCREEN = 480 // px along the slope: the whole motorcycle has left the picture
const STALL_S = 1.3
type Run = { phase: 'ready' | 'going' | 'gone' | 'stalling' | 'stalled'; pos: number; v: number; t: number }
const READY: Run = { phase: 'ready', pos: 0, v: 0, t: 0 }
const METER = { x: 30, y: 318, w: 460, max: 1000 }

const reducedQuery = () => (typeof window !== 'undefined' ? window.matchMedia?.('(prefers-reduced-motion: reduce)') : undefined)

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => reducedQuery()?.matches ?? false)
  useEffect(() => {
    const m = reducedQuery()
    if (!m) return
    const on = () => setReduced(m.matches)
    m.addEventListener?.('change', on)
    return () => m.removeEventListener?.('change', on)
  }, [])
  return reduced
}

export default function HillPush() {
  const [gear, setGear] = useState(3)
  const [hillId, setHillId] = useState<(typeof HILLS)[number]['id']>('steep')
  const [pillion, setPillion] = useState(true)
  const hill = HILLS.find((h) => h.id === hillId)!
  const push = pushAt(gear)
  const needed = neededFor(hill.grade, pillion)
  const spare = push - needed
  const climbs = spare > 0
  const angle = (Math.atan(hill.grade) * DRAW_STEEPER * 180) / Math.PI

  // Hill start: the motorcycle waits at the foot of the slope until "Pull away". If the gear gives more push
  // than the slope needs, it accelerates (a = spare push ÷ mass, the simulator's own numbers) up the hill and off
  // the left of the picture; if not, it shudders and stalls where it stands. Any change of setting puts it back.
  const reduced = usePrefersReducedMotion()
  const [run, setRun] = useState<Run>(READY)
  const accel = spare / (MASS + (pillion ? PILLION : 0))
  const accelRef = useRef(accel)
  useEffect(() => { accelRef.current = accel }, [accel])
  useEffect(() => {
    if (run.phase !== 'going' && run.phase !== 'stalling') return
    let raf = 0, last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      setRun((r) => {
        if (r.phase === 'going') {
          const v = r.v + accelRef.current * dt
          const pos = r.pos + v * dt * PX_PER_M
          return pos > OFF_SCREEN ? { ...r, phase: 'gone', pos: OFF_SCREEN, v } : { ...r, pos, v, t: r.t + dt }
        }
        if (r.phase === 'stalling') return r.t + dt > STALL_S ? { ...r, phase: 'stalled', t: STALL_S } : { ...r, t: r.t + dt }
        return r
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run.phase])
  const pullAway = () => {
    if (reduced) setRun(climbs ? { ...READY, phase: 'gone', pos: OFF_SCREEN } : { ...READY, phase: 'stalled' })
    else setRun({ ...READY, phase: climbs ? 'going' : 'stalling' })
  }
  const reset = () => setRun(READY)
  const choose = (f: () => void) => () => { f(); reset() }
  const shake = run.phase === 'stalling' ? Math.sin(run.t * 55) * 2 * (1 - run.t / STALL_S) : 0

  const contact = { x: bike.rear.x, y: GROUND }
  const pushLen = push * N_TO_PX
  const needLen = needed * N_TO_PX
  const mx = (n: number) => METER.x + (Math.min(n, METER.max) / METER.max) * METER.w

  return (
    <DiagramFrame
      stage={
        <svg viewBox="0 -78 520 464" className="w-full" role="img" aria-label={`Motorcycle${pillion ? ' with a pillion' : ''} on ${hill.label.toLowerCase()} in gear ${gear}: push ${Math.round(push)} newtons, needed ${Math.round(needed)} newtons`} data-hill-push>
          <g transform={`rotate(${angle.toFixed(2)} ${contact.x} ${contact.y})`} strokeLinejoin="round" strokeLinecap="round">
            {/* Road along the slope */}
            <line x1={-400} x2={900} y1={GROUND + 6} y2={GROUND + 6} strokeWidth={3} className="stroke-line-strong" />
            {Array.from({ length: 34 }, (_, i) => -400 + i * 40).map((x) => (
              <line key={x.toFixed(1)} x1={x} x2={x + 16} y1={GROUND + 14} y2={GROUND + 14} strokeWidth={2} className="stroke-line" />
            ))}

            <g transform={`translate(${(-run.pos).toFixed(1)} 0)`} data-bike-pos={run.pos.toFixed(0)}>
            <g transform={`translate(0 ${shake.toFixed(2)})`}>
              <BikeSilhouette type={bike} />
              {/* Rider */}
              <g className="stroke-ink-muted" fill="none" strokeWidth={6}>
                <path d={line(bike.hip, rider.knee, bike.foot)} />
                <path d={line(bike.hip, rider.shoulder)} strokeWidth={9} />
                <path d={line(rider.shoulder, rider.elbow, bike.hand)} />
              </g>
              <circle cx={rider.head.x} cy={rider.head.y} r={14} className="fill-surface-overlay stroke-ink-muted" strokeWidth={2} />
              {/* Pillion */}
              {pillion && (
                <g data-pillion>
                  <g className="stroke-coolant-300/70" fill="none" strokeWidth={6}>
                    <path d={line(pillionPose.hip, pillionBody.knee, pillionPose.foot)} />
                    <path d={line(pillionPose.hip, pillionBody.shoulder)} strokeWidth={9} />
                    <path d={line(pillionBody.shoulder, pillionBody.elbow, pillionPose.hand)} />
                  </g>
                  <circle cx={pillionBody.head.x} cy={pillionBody.head.y} r={14} className="fill-surface-overlay stroke-coolant-300/70" strokeWidth={2} />
                </g>
              )}
            </g>

            {/* Tug-of-war at the rear tyre: the push uphill (left) against what holds the motorcycle back, downhill (right) */}
            <g className="text-danger-400" data-arrow="needed">
              <line x1={contact.x + 8} y1={GROUND + 26} x2={contact.x + 8 + needLen} y2={GROUND + 26} strokeWidth={6} className="stroke-current" />
              <path d={`M${contact.x + 8 + needLen + 13},${GROUND + 26} L${contact.x + 8 + needLen - 1},${GROUND + 17} L${contact.x + 8 + needLen - 1},${GROUND + 35} Z`} className="fill-current" />
            </g>
            <g className="text-ignition-400" data-arrow="push">
              <line x1={contact.x - 8} y1={GROUND + 26} x2={contact.x - 8 - pushLen} y2={GROUND + 26} strokeWidth={6} className="stroke-current" />
              <path d={`M${contact.x - 8 - pushLen - 13},${GROUND + 26} L${contact.x - 8 - pushLen + 1},${GROUND + 17} L${contact.x - 8 - pushLen + 1},${GROUND + 35} Z`} className="fill-current" />
            </g>
            <circle cx={contact.x} cy={GROUND + 26} r={5} className="fill-ink-subtle" />
            </g>
          </g>

          {/* Labels stay level */}
          <text x={500} y={-56} textAnchor="end" className="fill-danger-400 font-mono text-[12px]">{hill.grade > 0 ? `Holding back: gravity + rolling ≈ ${Math.round(needed)} N` : `Holding back: rolling ≈ ${Math.round(needed)} N`}</text>
          <DiagramLabel x={20} y={-56} tone="ignition">{`Push at tyre, gear ${gear}: ${Math.round(push)} N`}</DiagramLabel>

          {/* Push meter */}
          <g data-push-meter>
            <text x={METER.x} y={METER.y - 12} className="fill-ink-subtle font-mono text-[11px]">Push at the tyre (N)</text>
            <rect x={METER.x} y={METER.y} width={METER.w} height={18} rx={4} className="fill-surface-overlay" />
            <rect x={METER.x} y={METER.y} width={mx(push) - METER.x} height={18} rx={4} className={climbs ? 'fill-ignition-400' : 'fill-ignition-400/45'} />
            <line x1={mx(needed)} x2={mx(needed)} y1={METER.y - 6} y2={METER.y + 24} strokeWidth={3} className="stroke-danger-400" />
            <text x={mx(needed)} y={METER.y + 38} textAnchor="middle" className="fill-danger-400 font-mono text-[11px]">{`needed ${Math.round(needed)}`}</text>
            {[0, 250, 500, 750, 1000].map((n) => (
              <text key={n} x={mx(n)} y={METER.y + 52} textAnchor={n === 0 ? 'start' : n === 1000 ? 'end' : 'middle'} className="tabular fill-ink-subtle font-mono text-[10px]">{n}</text>
            ))}
            <text x={METER.x + METER.w} y={METER.y - 12} textAnchor="end" className={cn('font-mono text-[12px] font-semibold', climbs ? 'fill-ok-400' : 'fill-danger-400')}>
              {climbs ? `Climbs · ${Math.round(spare)} N to spare` : `Can’t climb · ${Math.round(-spare)} N short`}
            </text>
          </g>
        </svg>
      }
      controls={
        <>
          <div className="flex flex-wrap items-center gap-4">
            <div role="group" aria-label="Gear" className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((g) => (
                <button key={g} type="button" aria-pressed={gear === g} onClick={choose(() => setGear(g))}
                  className={cn('h-9 w-12 rounded-lg border font-mono text-sm transition-colors', gear === g ? 'border-coolant-500/50 bg-coolant-950 text-coolant-200' : 'border-line text-ink-muted hover:text-ink')}>
                  {g}
                </button>
              ))}
            </div>
            <div role="group" aria-label="Road" className="flex gap-1.5">
              {HILLS.map((h) => (
                <button key={h.id} type="button" aria-pressed={hillId === h.id} onClick={choose(() => setHillId(h.id))}
                  className={cn('h-9 rounded-lg border px-3 text-sm transition-colors', hillId === h.id ? 'border-coolant-500/50 bg-coolant-950 text-coolant-200' : 'border-line text-ink-muted hover:text-ink')}>
                  {h.label}
                </button>
              ))}
            </div>
            <button type="button" aria-pressed={pillion} onClick={choose(() => setPillion((p) => !p))}
              className={cn('h-9 rounded-lg border px-3 text-sm transition-colors', pillion ? 'border-coolant-500/50 bg-coolant-950 text-coolant-200' : 'border-line text-ink-muted hover:text-ink')}>
              {pillion ? 'Pillion: on (+70 kg)' : 'Pillion: off'}
            </button>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={run.phase === 'ready' ? pullAway : reset} disabled={run.phase === 'going' || run.phase === 'stalling'}
              className="h-10 rounded-lg border border-ignition-500/60 bg-ignition-950 px-5 text-sm font-semibold text-ignition-200 disabled:opacity-60">
              {run.phase === 'ready' ? 'Pull away' : run.phase === 'going' ? 'Climbing…' : run.phase === 'stalling' ? 'Stalling…' : 'Try again'}
            </button>
            <span className={cn('text-sm', run.phase === 'gone' ? 'text-ok-400' : run.phase === 'stalled' ? 'text-danger-400' : 'text-ink-muted')} data-hill-result>
              {run.phase === 'gone' ? 'It climbed the hill.' : run.phase === 'stalled' ? 'Not enough push — it stalled.' : run.phase === 'ready' ? 'Set it up, then pull away.' : ''}
            </span>
          </div>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Readout label="Weight to move" value={`${MASS + (pillion ? PILLION : 0)} kg`} />
            <Readout label="Needed to keep climbing" value={`${Math.round(needed)} N`} />
            <Readout label={`Push in gear ${gear}`} value={`${Math.round(push)} N`} tone="coolant" />
            <Readout label="Result" value={climbs ? 'Climbs' : 'Stalls'} tone={climbs ? 'ok' : 'danger'} />
          </dl>
        </>
      }
      status={`${hill.grade > 0 ? `On a ${Math.round(hill.grade * 100)} % hill` : 'On the flat'}${pillion ? ' with a pillion' : ''}, about ${Math.round(needed)} N holds the motorcycle back. In gear ${gear} the same engine (at ${RPM.toLocaleString('en')} RPM, throttle wide open) pushes ${Math.round(push)} N at the tyre — ${
        climbs ? `${Math.round(spare)} N more than needed, so it climbs.` : `${Math.round(-spare)} N too little, so it slows, labours and stalls.`
      } Lower gears multiply the engine’s torque more, which is why first gear pulls up a steep hill when third can’t. Numbers from RideCraft’s simulator; the slope is drawn steeper than real.`}
    />
  )
}
