import { useMemo, useState } from 'react'
import { DiagramFrame } from '@/components/anatomy/DiagramFrame'
import { Readout } from '@/components/simulation/Readouts'
import { cn } from '@/lib/cn'
import { GRIP, WET_METAL_GRIP, WET_PAINT_GRIP } from '@/lib/mechanics/braking'
import { SURFACE_GRIP } from '@/lib/simulation/cockpitWorld'
import { REACTION_TIME, stoppingDistance } from '@/lib/simulation/stopping'

/*
 * Road surfaces and grip. The same tyre on five surfaces common on Indian roads: its contact
 * patch, the grip budget it has (drawn as a circle, μ × load — the friction circle's radius),
 * and the stopping distance from the chosen speed with both brakes at the grip limit.
 *
 * Grip values are the ones the site already uses: dry 0.9 and wet 0.5 (braking.ts), loose
 * gravel 0.35 (the cockpit's gravel surface), a wet painted line 0.28 (the cockpit's
 * wet-painted-line scenario) and a wet metal cover 0.2 (the tyre-grip lesson's "as low as
 * 0.2"). Stopping distances are simulated on the same model as the stopping-distance chart
 * (stopping.ts): a 1-second reaction, then both brakes with ABS. Real grip varies with the
 * tyre, its temperature and the exact surface, so these are illustrative values.
 *
 * Wet leaves, oil or diesel, and standing water are shown as hazards WITHOUT a grip value or
 * a stopping distance: their grip varies too much (how thick, how wet, which tyre, how fast)
 * for a single number to mean anything, and the site has no validated value for them.
 */

type SurfaceId = 'dry' | 'wet' | 'gravel' | 'paint' | 'metal'
type HazardId = 'leaves' | 'oil' | 'water'
type Choice = SurfaceId | HazardId

const SURFACES: { id: SurfaceId; label: string; mu: number; tip: string }[] = [
  { id: 'dry', label: 'Dry asphalt', mu: GRIP.dry, tip: 'The most grip an ordinary road gives — still squeeze the brakes on progressively. Worn or cold tyres give less.' },
  { id: 'wet', label: 'Wet asphalt', mu: GRIP.wet, tip: 'Wet grip varies a lot with the asphalt, the tyres and how much water and dirt there is; 0.5 is a typical model value, not a fixed number. Slow down earlier, leave a much bigger gap, and keep every input smooth. The first rain after a dry spell lifts oil and is slipperier still.' },
  { id: 'gravel', label: 'Gravel or sand', mu: SURFACE_GRIP.gravel, tip: 'The tyre rolls on loose stones instead of the road. Slow down before you reach it, stay upright, and avoid sudden braking or throttle on it.' },
  { id: 'paint', label: 'Wet painted line', mu: WET_PAINT_GRIP, tip: 'A wet road marking is far slipperier than the asphalt beside it. Don’t brake or lean on it: cross it upright and smoothly.' },
  { id: 'metal', label: 'Wet metal cover', mu: WET_METAL_GRIP, tip: 'Wet manhole and drain covers can be the slipperiest thing on the road. Ride around them when you safely can, or cross upright without braking.' },
]
const HAZARDS: { id: HazardId; label: string; tip: string }[] = [
  { id: 'leaves', label: 'Wet leaves', tip: 'Wet leaves can be as slippery as ice, and they hide what is underneath — potholes, covers, painted lines.' },
  { id: 'oil', label: 'Oil or diesel', tip: 'Spilt oil or diesel leaves a slick film, often near fuel stations, junctions and bus stops; you may see a rainbow sheen or smell it.' },
  { id: 'water', label: 'Standing water', tip: 'In standing water the tyre has to push the water away before it can grip; the faster you go, the less it manages. Puddles can also hide potholes.' },
]
const SPEEDS = [30, 40, 50]
const TILE = 220
const C = { x: TILE / 2, y: TILE / 2 }
/** Grip circle radius per unit μ, px. */
const R = 90

/** Deterministic pseudo-random points, so the texture doesn't change between renders. */
function dots(n: number, seed: number) {
  let s = seed
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  return Array.from({ length: n }, () => ({ x: rnd() * TILE, y: rnd() * TILE, r: rnd() }))
}
const SPECKS = dots(140, 7)
const STONES = dots(170, 11)

function Texture({ id }: { id: SurfaceId }) {
  const wet = id !== 'dry' && id !== 'gravel'
  return (
    <g>
      <rect width={TILE} height={TILE} className="fill-surface-overlay" />
      {SPECKS.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={0.6 + d.r} className="fill-line-strong" />
      ))}
      {id === 'gravel' &&
        STONES.map((d, i) => <ellipse key={i} cx={d.x} cy={d.y} rx={2 + d.r * 4} ry={1.5 + d.r * 3} className={i % 3 ? 'fill-ink-subtle' : 'fill-caution-400/40'} />)}
      {id === 'paint' && <rect x={C.x - 38} y={0} width={76} height={TILE} className="fill-ink/85" />}
      {id === 'metal' && (
        <g>
          <circle cx={C.x} cy={C.y} r={92} className="fill-ink-subtle stroke-ink-muted" strokeWidth={4} />
          {Array.from({ length: 11 }, (_, i) => {
            const y = C.y - 80 + i * 16
            const half = Math.sqrt(Math.max(0, 88 * 88 - (y - C.y) ** 2))
            return <line key={i} x1={C.x - half} x2={C.x + half} y1={y} y2={y} strokeWidth={2} className="stroke-line-strong" />
          })}
        </g>
      )}
      {wet && (
        <g className="fill-coolant-300/15">
          <path d="M0,40 C60,30 120,55 220,38 L220,52 C130,66 60,44 0,56 Z" />
          <path d="M0,150 C70,140 150,168 220,150 L220,160 C150,176 70,152 0,162 Z" />
        </g>
      )}
    </g>
  )
}

const LEAVES = dots(46, 23)
function HazardTexture({ id }: { id: HazardId }) {
  return (
    <g>
      <Texture id="wet" />
      {id === 'leaves' &&
        LEAVES.map((d, i) => (
          <ellipse key={i} cx={d.x} cy={d.y} rx={7 + d.r * 5} ry={3.5 + d.r * 2} transform={`rotate(${d.r * 180} ${d.x} ${d.y})`} className={i % 3 ? 'fill-caution-500/70' : 'fill-ignition-700/70'} />
        ))}
      {id === 'oil' && (
        <g>
          <ellipse cx={C.x + 6} cy={C.y + 4} rx={86} ry={60} className="fill-ink/15" />
          <ellipse cx={C.x - 10} cy={C.y - 6} rx={58} ry={38} fill="none" strokeWidth={3} className="stroke-coolant-300/40" />
          <ellipse cx={C.x + 14} cy={C.y + 10} rx={70} ry={48} fill="none" strokeWidth={3} className="stroke-ignition-300/30" />
        </g>
      )}
      {id === 'water' && <path d={`M10,${C.y - 50} C60,${C.y - 80} 160,${C.y - 70} 212,${C.y - 30} C220,${C.y + 30} 170,${C.y + 90} 100,${C.y + 84} C30,${C.y + 80} 0,${C.y + 20} 10,${C.y - 50} Z`} className="fill-coolant-400/30 stroke-coolant-300/50" strokeWidth={2} />}
    </g>
  )
}

export default function SurfaceGrip() {
  const [choice, setChoice] = useState<Choice>('wet')
  const [kmh, setKmh] = useState(40)
  const hazard = HAZARDS.find((x) => x.id === choice)
  const surface: SurfaceId = hazard ? 'wet' : (choice as SurfaceId)
  const s = SURFACES.find((x) => x.id === surface)!
  const distances = useMemo(() => Object.fromEntries(SURFACES.map((x) => [x.id, stoppingDistance(kmh, x.mu, 'both')])) as Record<SurfaceId, { reaction: number; braking: number }>, [kmh])
  const d = distances[surface]
  const dry = distances.dry
  const maxTotal = distances.metal.reaction + distances.metal.braking
  const W = 300
  const px = (m: number) => (m / maxTotal) * W
  const brakeArrow = 22 + s.mu * 70

  return (
    <DiagramFrame
      stage={
        <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          {hazard ? (
            <svg viewBox={`0 0 ${TILE} ${TILE}`} className="mx-auto w-full max-w-64 rounded-xl" role="img" aria-label={`${hazard.label}: grip very low and unpredictable, no reliable value`}>
              <HazardTexture id={hazard.id} />
              <circle cx={C.x} cy={C.y} r={GRIP.dry * R} fill="none" strokeWidth={1.5} strokeDasharray="4 5" className="stroke-ink-muted" />
              <rect x={C.x - 13} y={C.y - 80} width={26} height={160} rx={12} className="fill-bg/70 stroke-ink-subtle" />
              <ellipse cx={C.x} cy={C.y} rx={10} ry={20} className="fill-ignition-400" />
              {/* No single grip circle: a band of "anywhere from very little" */}
              <circle cx={C.x} cy={C.y} r={0.3 * R} strokeWidth={3} strokeDasharray="6 6" className="fill-danger-500/20 stroke-danger-400" />
              <text x={C.x} y={C.y + 0.3 * R + 18} textAnchor="middle" className="fill-danger-400 font-mono text-[12px]">grip: very low, varies</text>
              <text x={8} y={TILE - 10} className="fill-ink font-mono text-[11px]">contact patch</text>
              <text x={TILE - 8} y={18} textAnchor="end" className="fill-ink-muted font-mono text-[10px]">- - dry road</text>
            </svg>
          ) : (
          <svg viewBox={`0 0 ${TILE} ${TILE}`} className="mx-auto w-full max-w-64 rounded-xl" role="img" aria-label={`${s.label}: grip ${s.mu.toFixed(2)}, the grip circle is ${Math.round((s.mu / GRIP.dry) * 100)} percent of the dry-road circle`}>
            <Texture id={surface} />
            {/* Dry-road grip circle for comparison, and this surface's */}
            <circle cx={C.x} cy={C.y} r={GRIP.dry * R} fill="none" strokeWidth={1.5} strokeDasharray="4 5" className="stroke-ink-muted" />
            {/* Tyre from above, and its contact patch */}
            <rect x={C.x - 13} y={C.y - 80} width={26} height={160} rx={12} className="fill-bg/70 stroke-ink-subtle" />
            <ellipse cx={C.x} cy={C.y} rx={10} ry={20} className="fill-ignition-400" />
            <circle cx={C.x} cy={C.y} r={s.mu * R} strokeWidth={3} className={cn(s.mu >= 0.5 ? 'fill-ok-500/15 stroke-ok-400' : 'fill-danger-500/15 stroke-danger-400')} />
            {/* Braking force the tyre can give: backwards (the motorcycle travels up the page) */}
            <line x1={C.x} y1={C.y + 20} x2={C.x} y2={C.y + brakeArrow} strokeWidth={5} className="stroke-coolant-300" />
            <path d={`M${C.x - 8},${C.y + brakeArrow - 10} L${C.x},${C.y + brakeArrow} L${C.x + 8},${C.y + brakeArrow - 10}`} fill="none" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" className="stroke-coolant-300" />
            <text x={8} y={TILE - 10} className="fill-ink font-mono text-[11px]">contact patch</text>
            <text x={TILE - 8} y={18} textAnchor="end" className="fill-ink-muted font-mono text-[10px]">- - dry road</text>
          </svg>
          )}
          {hazard ? (
            <div className="space-y-2 text-sm">
              <p className="text-ink">{`${hazard.label}: no reliable stopping estimate`}</p>
              <p className="text-ink-muted">{`Its grip changes too much with how thick or deep it is, the tyre and the speed for one number to mean anything. Reacting alone still covers ${d.reaction.toFixed(0)} m from ${kmh} km/h. Slow down before it, stay upright, and don’t brake or lean on it.`}</p>
            </div>
          ) : (
          <svg viewBox={`0 0 ${W + 70} 150`} className="w-full" role="img" aria-label={`Stopping from ${kmh} km/h: ${d.reaction.toFixed(0)} metres reacting plus ${d.braking.toFixed(0)} metres braking`}>
            <text x={0} y={14} className="fill-ink-muted text-[12px]">{`Stopping from ${kmh} km/h`}</text>
            {[
              { y: 30, label: s.label, r: d.reaction, b: d.braking, on: true },
              ...(surface === 'dry' ? [] : [{ y: 92, label: 'Dry asphalt (for comparison)', r: dry.reaction, b: dry.braking, on: false }]),
            ].map((row) => (
              <g key={row.y} opacity={row.on ? 1 : 0.55}>
                <text x={0} y={row.y + 10} className="fill-ink text-[12px]">{row.label}</text>
                <rect x={0} y={row.y + 18} width={px(row.r)} height={20} rx={3} className="fill-line-strong" />
                <rect x={px(row.r)} y={row.y + 18} width={px(row.b)} height={20} rx={3} className={row.on ? 'fill-coolant-400' : 'fill-ink-subtle'} />
                <text x={px(row.r + row.b) + 6} y={row.y + 33} className="tabular fill-ink font-mono text-[12px]">{`${(row.r + row.b).toFixed(0)} m`}</text>
              </g>
            ))}
            <text x={0} y={146} className="fill-ink-subtle text-[10px]">{`grey: ${REACTION_TIME} s reacting · colour: braking · RideCraft model, illustrative`}</text>
          </svg>
          )}
        </div>
      }
      controls={
        <>
          <div role="group" aria-label="Road surface" className="flex flex-wrap gap-1.5">
            {SURFACES.map((x) => (
              <button key={x.id} type="button" aria-pressed={choice === x.id} onClick={() => setChoice(x.id)} className={cn('h-8 rounded-lg border px-3 text-sm transition-colors', choice === x.id ? 'border-coolant-500/50 bg-coolant-950 text-coolant-200' : 'border-line text-ink-muted hover:text-ink')}>
                {x.label}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Other slippery hazards" className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-ink-subtle">Also slippery:</span>
            {HAZARDS.map((x) => (
              <button key={x.id} type="button" aria-pressed={choice === x.id} onClick={() => setChoice(x.id)} className={cn('h-8 rounded-lg border px-3 text-sm transition-colors', choice === x.id ? 'border-danger-500/50 bg-danger-950 text-danger-300' : 'border-line text-ink-muted hover:text-ink')}>
                {x.label}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Speed" className="flex flex-wrap gap-1.5">
            {SPEEDS.map((v) => (
              <button key={v} type="button" aria-pressed={kmh === v} onClick={() => setKmh(v)} className={cn('h-8 rounded-lg border px-3 text-sm transition-colors', kmh === v ? 'border-coolant-500/50 bg-coolant-950 text-coolant-200' : 'border-line text-ink-muted hover:text-ink')}>
                {v} km/h
              </button>
            ))}
          </div>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Readout label="Grip" value={hazard ? 'Very low · varies' : `μ ≈ ${s.mu.toFixed(2)}`} tone={!hazard && s.mu >= 0.5 ? 'ok' : 'danger'} />
            <Readout label="Reacting" value={`${d.reaction.toFixed(0)} m`} />
            <Readout label="Braking" value={hazard ? '—' : `${d.braking.toFixed(0)} m`} tone="coolant" />
            <Readout label="Total" value={hazard ? '—' : `${(d.reaction + d.braking).toFixed(0)} m`} />
          </dl>
        </>
      }
      status={hazard ? `${hazard.tip} There is no single grip value for it, so no stopping distance is shown. Look well ahead, slow down before you reach it, and cross it upright without braking.` : `${s.tip} The circle is the tyre’s grip budget: everything it can do — braking, accelerating, turning — has to fit inside it. Real grip varies with the tyre, its temperature and the exact surface.`}
    />
  )
}
