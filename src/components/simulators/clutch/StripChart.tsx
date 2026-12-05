import { useState, type PointerEvent } from 'react'
import type { Sample } from '@/hooks/usePowertrainSim'

/*
 * The last few seconds of engine RPM and wheel-side RPM, on one axis. Engine in the
 * accent, wheel side muted, both direct-labelled at the right; hover (mouse) for values.
 *
 * Wheel-side RPM is the speed the engine would turn at if the clutch were locked at the
 * current road speed and gear. While the plates slip, the gap between the two lines is
 * shaded amber; when the clutch locks the lines join and run as one (marked "Locked").
 * A lane under the plot shows the clutch at each moment: in, slipping, locked or neutral.
 * In neutral (or with the engine off) the wheel side isn't drawn — nothing connects it.
 */

const MAX = 10000
const P = { left: 40, right: 400, top: 12, bottom: 138 }
const LANE = { top: 146, height: 8 }
const y = (rpm: number) => P.bottom - (Math.min(Math.max(rpm, 0), MAX) / MAX) * (P.bottom - P.top)

const LANE_CLASS: Record<Sample['link'], string> = {
  off: 'fill-transparent',
  neutral: 'fill-ok-500',
  in: 'fill-ink-subtle',
  slipping: 'fill-caution-400',
  locked: 'fill-coolant-400',
}
const LINK_TEXT: Record<Sample['link'], string> = { off: 'Engine off', neutral: 'Neutral', in: 'Clutch in', slipping: 'Slipping', locked: 'Locked' }

/** Consecutive samples that share a predicate, as index runs. */
function runs(samples: Sample[], keep: (s: Sample) => boolean) {
  const out: Sample[][] = []
  let cur: Sample[] = []
  for (const s of samples) {
    if (keep(s)) cur.push(s)
    else if (cur.length) {
      out.push(cur)
      cur = []
    }
  }
  if (cur.length) out.push(cur)
  return out
}

export function StripChart({ samples: all, now, window = 12 }: { samples: Sample[]; now: number; window?: number }) {
  const [hover, setHover] = useState<number | null>(null)
  const samples = all.filter((s) => s.t >= now - window)
  const x = (t: number) => P.right - ((now - t) / window) * (P.right - P.left)
  const path = (pts: Sample[], key: 'engineRpm' | 'wheelRpm') => pts.map((s, i) => `${i ? 'L' : 'M'}${x(s.t).toFixed(1)},${y(s[key]).toFixed(1)}`).join(' ')
  const connected = (s: Sample) => s.link !== 'neutral' && s.link !== 'off'
  const last = samples.at(-1)
  const hovered = hover !== null && samples.length ? samples.reduce((a, b) => (Math.abs(b.t - hover) < Math.abs(a.t - hover) ? b : a)) : null
  // The moments the clutch locked: where the two lines join.
  const locks = samples.filter((s, i) => i > 0 && s.link === 'locked' && samples[i - 1].link !== 'locked' && connected(samples[i - 1]))

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === 'touch') return
    const ctm = e.currentTarget.getScreenCTM()
    if (!ctm) return
    const px = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse()).x
    if (px < P.left || px > P.right) return setHover(null)
    setHover(now - ((P.right - px) / (P.right - P.left)) * window)
  }

  const tipX = hovered ? Math.min(x(hovered.t) + 6, P.right - 122) : 0

  return (
    <figure className="space-y-2" data-strip-chart>
      <svg viewBox="0 0 460 176" className="w-full" role="img" aria-label={`Engine and wheel-side RPM over the last ${window} seconds`} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        {[0, 2500, 5000, 7500, 10000].map((r) => (
          <g key={r}>
            <line x1={P.left} x2={P.right} y1={y(r)} y2={y(r)} strokeWidth={1} className="stroke-line" />
            <text x={P.left - 6} y={y(r) + 3.5} textAnchor="end" className="tabular fill-ink-subtle font-mono text-[9px]">
              {r / 1000}k
            </text>
          </g>
        ))}

        {/* Slip: the gap between engine and wheel side while the plates slide */}
        {runs(samples, (s) => s.link === 'slipping').map((r) => (
          <path
            key={`slip-${r[0].t}`}
            d={`${path(r, 'engineRpm')} ${[...r].reverse().map((s) => `L${x(s.t).toFixed(1)},${y(s.wheelRpm).toFixed(1)}`).join(' ')} Z`}
            className="fill-caution-400"
            opacity={0.28}
          />
        ))}

        {runs(samples, connected).map((r) => (
          <path key={`w-${r[0].t}`} d={path(r, 'wheelRpm')} fill="none" strokeWidth={2} strokeDasharray="5 3" strokeLinejoin="round" className="stroke-ink-muted" />
        ))}
        <path d={path(samples, 'engineRpm')} fill="none" strokeWidth={2.5} strokeLinejoin="round" className="stroke-coolant-400" />

        {locks.map((s) => (
          <g key={`lock-${s.t}`} data-lock-mark>
            <circle cx={x(s.t)} cy={y(s.engineRpm)} r={4.5} strokeWidth={2} className="fill-coolant-400 stroke-bg" />
            <text x={x(s.t)} y={y(s.engineRpm) - 8} textAnchor="middle" className="fill-ink text-[9px]">
              Locked
            </text>
          </g>
        ))}

        {/* Clutch lane */}
        <g opacity={0.85}>
          {samples.slice(1).map((s, i) => (
            <rect key={s.t} x={x(samples[i].t)} y={LANE.top} width={Math.max(0.5, x(s.t) - x(samples[i].t) + 0.4)} height={LANE.height} className={LANE_CLASS[s.link]} />
          ))}
        </g>
        <text x={P.right + 6} y={LANE.top + 7} className="fill-ink-subtle text-[9px]">
          Clutch
        </text>
        <text x={P.left} y={LANE.top + LANE.height + 14} className="fill-ink-subtle text-[9px]">
          −{window} s
        </text>
        <text x={P.right} y={LANE.top + LANE.height + 14} textAnchor="end" className="fill-ink-subtle text-[9px]">
          now
        </text>

        {last && (
          <>
            <text x={P.right + 6} y={y(last.engineRpm) + (!connected(last) || last.engineRpm >= last.wheelRpm ? -2 : 10)} className="fill-ink text-[10px]">
              Engine
            </text>
            {connected(last) && (
              <text x={P.right + 6} y={y(last.wheelRpm) + (last.engineRpm >= last.wheelRpm ? 10 : -2)} className="fill-ink-muted text-[10px]">
                Wheel side
              </text>
            )}
          </>
        )}
        {hovered && (
          <g>
            <line x1={x(hovered.t)} x2={x(hovered.t)} y1={P.top} y2={P.bottom} strokeWidth={1} className="stroke-ink-muted" />
            <circle cx={x(hovered.t)} cy={y(hovered.engineRpm)} r={4} strokeWidth={2} className="fill-coolant-400 stroke-bg" />
            {connected(hovered) && <circle cx={x(hovered.t)} cy={y(hovered.wheelRpm)} r={4} strokeWidth={2} className="fill-ink-muted stroke-bg" />}
            <rect x={tipX} y={P.top} width={120} height={56} rx={6} className="fill-surface-overlay stroke-line-strong" />
            <text x={tipX + 6} y={P.top + 16} className="tabular fill-ink font-mono text-[10px]">
              {`Engine ${Math.round(hovered.engineRpm)}`}
            </text>
            <text x={tipX + 6} y={P.top + 31} className="tabular fill-ink-muted font-mono text-[10px]">
              {connected(hovered) ? `Wheel  ${Math.round(Math.max(0, hovered.wheelRpm))}` : 'Wheel  —'}
            </text>
            <text x={tipX + 6} y={P.top + 46} className="fill-ink-muted text-[10px]">
              {LINK_TEXT[hovered.link]}
              {hovered.gear ? ` · gear ${hovered.gear}` : ''}
            </text>
          </g>
        )}
      </svg>
      <figcaption className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 bg-coolant-400" aria-hidden /> Engine RPM
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 border-t-2 border-dashed border-ink-muted" aria-hidden /> Wheel-side RPM
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-4 rounded-sm bg-caution-400/40" aria-hidden /> Slip
        </span>
        <span className="flex items-center gap-1.5 text-ink-subtle">
          Clutch lane:
          <span className="h-2 w-3 rounded-sm bg-ink-subtle" aria-hidden /> in
          <span className="h-2 w-3 rounded-sm bg-caution-400" aria-hidden /> slipping
          <span className="h-2 w-3 rounded-sm bg-coolant-400" aria-hidden /> locked
          <span className="h-2 w-3 rounded-sm bg-ok-500" aria-hidden /> neutral
        </span>
      </figcaption>
    </figure>
  )
}
