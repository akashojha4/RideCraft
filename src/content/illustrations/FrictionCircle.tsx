import { useState } from 'react'
import { DiagramFrame } from '@/components/anatomy/DiagramFrame'
import { Readout } from '@/components/simulation/Readouts'
import { Slider } from '@/components/ui/Slider'
import { cn } from '@/lib/cn'
import { lateralG } from '@/lib/mechanics/cornering'

/*
 * Handling lesson 9: the friction circle. A tyre can push on the road in any direction, but
 * the total — braking or driving force combined with cornering force — can't exceed
 * μ × the load on it: √(ax² + ay²) ≤ μ·g. Cornering at a lean uses ay = g·tan(lean); whatever
 * is left of the circle is all that remains for braking or accelerating.
 *
 * Simplified, illustrative model: a² + b² ≤ (μg)², everything in g (a = braking demand,
 * b = cornering demand, μg = the grip limit). "Maximum braking capacity remaining" is the most
 * braking the tyre can give IN TOTAL while it is also cornering, √(μ² − b²) — it is not extra
 * braking on top of whatever is requested. Real tyres, loads and motorcycles differ.
 */

const SURFACES = [
  { id: 'dry', label: 'Dry asphalt', mu: 0.9 },
  { id: 'wet', label: 'Wet asphalt', mu: 0.5 },
  { id: 'gravel', label: 'Loose gravel', mu: 0.35 },
  { id: 'paint', label: 'Wet road paint', mu: 0.25 },
] as const
const R = 120
const C = { x: 160, y: 150 }
const SCALE = R / 1

export default function FrictionCircle() {
  const [surface, setSurface] = useState<(typeof SURFACES)[number]['id']>('dry')
  const [lean, setLean] = useState(25)
  const [brake, setBrake] = useState(20)
  const mu = SURFACES.find((s) => s.id === surface)!.mu
  const ay = lateralG(lean)
  const ax = brake / 100
  const used = Math.hypot(ax, ay)
  const share = used / mu
  const sliding = share > 1
  const spare = Math.sqrt(Math.max(0, mu * mu - ay * ay))
  const dot = { x: C.x + ay * SCALE, y: C.y + ax * SCALE }
  /** The most braking possible at this lean: where the cornering line meets the circle. */
  const cap = { x: C.x + Math.min(ay, mu) * SCALE, y: C.y + spare * SCALE }
  const excess = Math.max(0, ax - spare)

  return (
    <DiagramFrame
      stage={
        <div className="grid items-center gap-4 sm:grid-cols-[3fr_2fr]">
          <svg viewBox="0 0 320 300" className="w-full" role="img" aria-label={`Friction circle: ${Math.round(share * 100)} percent of the grip used`}>
            {/* Grip available on this surface, and the dry-road circle for comparison */}
            <circle cx={C.x} cy={C.y} r={0.9 * SCALE} fill="none" strokeWidth={1} strokeDasharray="3 4" className="stroke-line-strong" />
            <circle cx={C.x} cy={C.y} r={mu * SCALE} strokeWidth={2} className={cn(sliding ? 'fill-danger-500/10 stroke-danger-400' : 'fill-ok-500/10 stroke-ok-400')} />
            <line x1={C.x - R - 10} x2={C.x + R + 10} y1={C.y} y2={C.y} strokeWidth={1} className="stroke-line-strong" />
            <line x1={C.x} x2={C.x} y1={C.y - R - 10} y2={C.y + R + 10} strokeWidth={1} className="stroke-line-strong" />
            <text x={C.x + R + 8} y={C.y - 6} textAnchor="end" className="fill-ink-subtle text-[10px]">
              cornering →
            </text>
            <text x={C.x + 6} y={C.y + R + 8} className="fill-ink-subtle text-[10px]">
              braking ↓
            </text>
            <text x={C.x + 6} y={C.y - R - 2} className="fill-ink-subtle text-[10px]">
              accelerating ↑
            </text>
            {surface !== 'dry' && (
              <text x={C.x - 0.64 * SCALE} y={C.y - 0.64 * SCALE - 4} textAnchor="end" className="fill-ink-subtle text-[9px]">
                dry road
              </text>
            )}
            {/* Components and the total */}
            <line x1={C.x} y1={C.y} x2={dot.x} y2={C.y} strokeWidth={3} className="stroke-coolant-400" />
            <line x1={dot.x} y1={C.y} x2={dot.x} y2={dot.y} strokeWidth={3} className="stroke-ignition-400" />
            <line x1={C.x} y1={C.y} x2={dot.x} y2={dot.y} strokeWidth={2} strokeDasharray="4 3" className="stroke-ink" />
            {/* Over the limit: the part of the request the tyre can't deliver */}
            {sliding && ay < mu && <line x1={cap.x} y1={cap.y} x2={dot.x} y2={Math.min(290, dot.y)} strokeWidth={4} className="stroke-danger-400" />}
            {/* Maximum braking at this lean, on the circle */}
            {ay < mu && (
              <g>
                <circle cx={cap.x} cy={cap.y} r={6} strokeWidth={2.5} className="fill-bg stroke-ok-400" />
                <text x={cap.x - 10} y={cap.y + 4} textAnchor="end" className="fill-ok-400 text-[10px]">max braking at this lean</text>
              </g>
            )}
            <circle cx={Math.min(310, dot.x)} cy={Math.min(290, dot.y)} r={7} strokeWidth={2.5} className={sliding ? 'fill-danger-400 stroke-bg' : 'fill-ink stroke-bg'} />
            {sliding && <text x={Math.min(310, dot.x) - 10} y={Math.min(290, dot.y) + 4} textAnchor="end" className="fill-danger-400 text-[10px]">requested: over the limit</text>}
            <text x={6} y={294} className="fill-ink-subtle text-[9px]">Illustrative model: braking² + cornering² ≤ (μg)²</text>
          </svg>
          <dl className="grid grid-cols-1 gap-3">
            <Readout label="Current cornering demand" value={`${ay.toFixed(2)} g`} tone="coolant" />
            <Readout label="Requested braking demand" value={`${ax.toFixed(2)} g`} />
            <Readout label="Combined grip demand" value={`${used.toFixed(2)} g · ${Math.round(share * 100)} % of limit`} tone={sliding ? 'danger' : share > 0.8 ? 'caution' : 'ok'} />
            <Readout label="Available grip limit" value={`${mu.toFixed(2)} g`} />
            <Readout label="Maximum braking capacity remaining" value={`${spare.toFixed(2)} g in total`} tone="ok" />
          </dl>
        </div>
      }
      controls={
        <>
          <div role="group" aria-label="Road surface" className="flex flex-wrap gap-1.5">
            {SURFACES.map((s) => (
              <button key={s.id} type="button" aria-pressed={surface === s.id} onClick={() => setSurface(s.id)} className={cn('h-8 rounded-lg border px-3 text-sm', surface === s.id ? 'border-coolant-500/50 bg-coolant-950 text-coolant-200' : 'border-line text-ink-muted hover:text-ink')}>
                {s.label} · μ {s.mu}
              </button>
            ))}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Slider label="Lean angle" value={lean} onChange={setLean} min={0} max={45} valueText={`${lean}°`} tone="coolant" />
            <Slider label="Requested braking" value={brake} onChange={setBrake} min={0} max={100} valueText={`${(brake / 100).toFixed(2)} g`} />
          </div>
        </>
      }
      status={
        sliding
          ? `Over the limit: cornering at ${lean}° already uses ${ay.toFixed(2)} g of grip, so the most braking the tyre can give at this lean is ${spare.toFixed(2)} g in total. The ${ax.toFixed(2)} g requested is ${excess.toFixed(2)} g more than that: combined, the tyres are asked for ${used.toFixed(2)} g against a ${mu.toFixed(2)} g limit, and they may lose traction. You can't brake at ${ax.toFixed(2)} g and still have ${spare.toFixed(2)} g left over — ${spare.toFixed(2)} g is the whole budget for braking at this lean. Brake before the corner, while upright. (Illustrative model; real tyres and motorcycles differ.)`
          : `Within the limit: cornering at ${lean}° uses ${ay.toFixed(2)} g of grip, and the ${ax.toFixed(2)} g of braking brings the combined demand to ${used.toFixed(2)} g — ${Math.round(share * 100)} % of the ${mu.toFixed(2)} g limit. At this lean the most braking possible in total is ${spare.toFixed(2)} g. ${surface !== 'dry' ? 'On this surface the circle is much smaller — the same lean leaves far less margin.' : 'The more you lean, the less you can brake, and the other way round.'} (Illustrative model; real tyres and motorcycles differ.)`
      }
    />
  )
}
