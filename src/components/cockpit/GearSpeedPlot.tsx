import { GEARS, REDLINE_RPM, rpmAtSpeed } from '@/lib/mechanics/gearbox'
import { cn } from '@/lib/cn'

/*
 * Live engine-RPM-against-road-speed plot for the cockpit. The five gear lines are the same
 * straight lines as the lesson chart (GearSpeedChart); a dot shows where the motorcycle is
 * right now, with a short fading trail of the last few seconds.
 *
 * With the clutch out the engine is locked to the wheel, so the dot rides the selected gear's
 * line. Pull the clutch in and the engine is free: the dot leaves the line (the revs fall
 * towards idle while the speed carries on). Select the next gear and let the clutch out, and
 * the dot joins the new gear's line — the same picture the gear-change video draws.
 */

const MAX_SPEED = 110
const MAX_RPM = 10000
const LUG_RPM = 2500
const TRAIL_SECONDS = 5
const P = { left: 52, right: 446, top: 18, bottom: 206 }
const x = (kmh: number) => P.left + (Math.min(Math.max(kmh, 0), MAX_SPEED) / MAX_SPEED) * (P.right - P.left)
const y = (rpm: number) => P.bottom - (Math.min(Math.max(rpm, 0), MAX_RPM) / MAX_RPM) * (P.bottom - P.top)
const ordinal = ['1st', '2nd', '3rd', '4th', '5th']

const lines = GEARS.map((_, i) => {
  const g = i + 1
  const slope = rpmAtSpeed(1, g)
  return { g, slope, end: Math.min(MAX_SPEED, MAX_RPM / slope) }
})

export interface GearSpeedPoint {
  t: number
  kmh: number
  engineRpm: number
}

export interface GearSpeedPlotProps {
  kmh: number
  rpm: number
  /** 0 = neutral. */
  gear: number
  running: boolean
  /** Clutch clamping force, 0 (lever fully in) to 1 (fully out). */
  clamp: number
  /** The clutch plates are gripping without slip. */
  locked: boolean
  slipping: boolean
  /** Recent samples (seconds, km/h, RPM) for the trail. */
  history: readonly GearSpeedPoint[]
  className?: string
}

type Link = 'off' | 'neutral' | 'in' | 'slipping' | 'locked'

function linkOf(p: GearSpeedPlotProps): Link {
  if (!p.running) return 'off'
  if (p.gear === 0) return 'neutral'
  if (p.clamp <= 0) return 'in'
  if (p.slipping || !p.locked) return 'slipping'
  return 'locked'
}

const clutchText: Record<Link, string> = { off: '—', neutral: 'Neutral', in: 'In', slipping: 'Slipping', locked: 'Out' }

function explain(link: Link, gear: number, rpm: number): string {
  const g = ordinal[gear - 1]
  switch (link) {
    case 'off':
      return 'Engine off. Start it, and the dot shows where the engine is.'
    case 'neutral':
      return 'Neutral: the engine isn’t connected to the wheel, so the dot isn’t on any gear line.'
    case 'in':
      return `Clutch in: the engine is disconnected, so the dot drops off the gear lines as the revs fall towards idle. Let the clutch out smoothly to join the ${g}-gear line.`
    case 'slipping':
      return `Clutch slipping: the plates are pulling the engine towards the ${g}-gear line.`
    case 'locked':
      return rpm >= REDLINE_RPM
        ? `In the red on the ${g}-gear line — change up, or close the throttle.`
        : rpm < LUG_RPM
          ? `On the ${g}-gear line, but below ${LUG_RPM.toLocaleString('en')} RPM the engine labours.`
          : `Clutch out in ${g}: the engine is locked to the wheel, so the dot rides the ${g}-gear line.`
  }
}

export function GearSpeedPlot(props: GearSpeedPlotProps) {
  const { kmh, rpm, gear, running, history, className } = props
  const link = linkOf(props)
  const now = history.at(-1)?.t ?? 0
  const trail = running ? history.filter((h) => h.t >= now - TRAIL_SECONDS) : []
  const zone = rpm >= REDLINE_RPM ? 'high' : rpm < LUG_RPM ? 'low' : 'ok'
  const dotClass = zone === 'high' ? 'fill-danger-400' : zone === 'low' ? 'fill-caution-400' : 'fill-ok-400'

  return (
    <section aria-labelledby="gear-plot-title" data-gear-plot data-link={link} className={cn('rounded-2xl border border-line bg-surface p-4', className)}>
      <div className="grid gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center">
        <svg viewBox="0 0 470 240" className="w-full" role="img" aria-label={`Engine RPM against road speed for each gear. Now: ${Math.round(kmh)} km/h at ${Math.round(rpm)} RPM, ${gear ? ordinal[gear - 1] + ' gear' : 'neutral'}.`}>
          {/* Zones */}
          <rect x={P.left} y={y(MAX_RPM)} width={P.right - P.left} height={y(REDLINE_RPM) - y(MAX_RPM)} className="fill-danger-500" opacity={0.16} />
          <rect x={P.left} y={y(LUG_RPM)} width={P.right - P.left} height={y(0) - y(LUG_RPM)} className="fill-caution-500" opacity={0.14} />
          <rect x={P.left} y={y(REDLINE_RPM)} width={P.right - P.left} height={y(LUG_RPM) - y(REDLINE_RPM)} className="fill-ok-500" opacity={0.2} />
          <text x={P.right - 6} y={y(REDLINE_RPM) + 14} textAnchor="end" className="fill-ok-400 text-[10px]">
            Good zone
          </text>
          <text x={P.left + 6} y={y(REDLINE_RPM) - 5} className="fill-ink-muted text-[10px]">
            Redline
          </text>
          <text x={P.right - 6} y={y(LUG_RPM / 2) + 4} textAnchor="end" className="fill-ink-subtle text-[10px]">
            Labouring below {LUG_RPM.toLocaleString('en')}
          </text>

          {/* Grid and axes */}
          {[0, 2000, 4000, 6000, 8000, 10000].map((r) => (
            <g key={r}>
              <line x1={P.left} x2={P.right} y1={y(r)} y2={y(r)} strokeWidth={1} className="stroke-line" />
              <text x={P.left - 8} y={y(r) + 3.5} textAnchor="end" className="tabular fill-ink-subtle font-mono text-[10px]">
                {r / 1000}k
              </text>
            </g>
          ))}
          {[0, 20, 40, 60, 80, 100].map((s) => (
            <text key={s} x={x(s)} y={P.bottom + 15} textAnchor="middle" className="tabular fill-ink-subtle font-mono text-[10px]">
              {s}
            </text>
          ))}
          <text x={(P.left + P.right) / 2} y={P.bottom + 31} textAnchor="middle" className="fill-ink-subtle text-[10px]">
            Road speed (km/h)
          </text>
          <text x={8} y={10} className="fill-ink-subtle text-[10px]">
            Engine RPM
          </text>

          {/* Gear lines: the selected gear on top */}
          {[...lines].sort((a, b) => Number(a.g === gear) - Number(b.g === gear)).map((d) => {
            const active = d.g === gear
            const ex = x(d.end)
            const ey = y(d.slope * d.end)
            const atTop = d.end < MAX_SPEED
            return (
              <g key={d.g} data-gear-line={d.g} data-active={active || undefined}>
                <line x1={x(0)} y1={y(0)} x2={ex} y2={ey} strokeLinecap="round" strokeWidth={active ? 3 : 2} className={active ? 'stroke-coolant-400' : 'stroke-ink-subtle'} opacity={active ? 1 : 0.45} />
                <text x={atTop ? ex : ex + 5} y={atTop ? P.top - 5 : ey + 4} textAnchor={atTop ? 'middle' : 'start'} className={cn('font-mono text-[10px]', active ? 'fill-ink' : 'fill-ink-subtle')}>
                  {ordinal[d.g - 1]}
                </text>
              </g>
            )
          })}
          <line x1={P.left} x2={P.right} y1={P.bottom} y2={P.bottom} strokeWidth={1} className="stroke-line-strong" />

          {/* Trail: older points fade out */}
          {trail.slice(1).map((h, i) => {
            const a = trail[i]
            const age = (now - h.t) / TRAIL_SECONDS
            return <line key={h.t} x1={x(a.kmh)} y1={y(a.engineRpm)} x2={x(h.kmh)} y2={y(h.engineRpm)} strokeWidth={2.5} strokeLinecap="round" className="stroke-ignition-400" opacity={Math.max(0, 0.7 * (1 - age))} />
          })}

          {/* Where the motorcycle is now */}
          {running && <circle data-gear-dot cx={x(kmh)} cy={y(rpm)} r={7} strokeWidth={3} className={cn('stroke-bg', dotClass)} />}
        </svg>

        <div className="space-y-3">
          <h2 id="gear-plot-title" className="text-base font-semibold text-ink">
            Where the engine is on the gear graph
          </h2>
          <dl className="grid grid-cols-4 gap-2 text-center">
            {[
              ['Speed', `${Math.round(kmh)}`, 'km/h'],
              ['RPM', running ? (Math.round(rpm / 10) * 10).toLocaleString('en') : '0', ''],
              ['Gear', gear ? String(gear) : 'N', ''],
              ['Clutch', clutchText[link], ''],
            ].map(([k, v, unit]) => (
              <div key={k} className="rounded-xl border border-line bg-bg/60 px-1 py-2">
                <dt className="text-[11px] tracking-wide text-ink-subtle uppercase">{k}</dt>
                <dd className={cn('tabular font-mono text-lg text-ink', k === 'Gear' && gear === 0 && 'text-ok-400')} data-gear-readout={k.toLowerCase()}>
                  {v}
                  {unit && <span className="ml-0.5 text-xs text-ink-subtle">{unit}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-ink-muted" data-gear-plot-note>
            {explain(link, gear, rpm)}
          </p>
          <p className="text-xs text-ink-subtle">The highlighted line is the gear you’ve selected. The orange trail shows the last few seconds.</p>
        </div>
      </div>
    </section>
  )
}
