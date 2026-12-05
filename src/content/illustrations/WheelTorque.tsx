import { useState } from 'react'
import { DiagramFrame } from '@/components/anatomy/DiagramFrame'
import { Readout } from '@/components/simulation/Readouts'
import { GEARS, overallRatio } from '@/lib/mechanics/gearbox'
import { cn } from '@/lib/cn'
import { ENGINE_TORQUE, PULL_RPM, pushAt, speedAt, wheelTorqueAt } from './gearTrade.data'

/*
 * The gear trade in one chart: for each gear, the push at the rear tyre (orange, left scale) next to the
 * road speed (cyan, right scale), both with the engine at the same 4,000 RPM and the throttle wide open.
 * Push falls gear by gear while speed rises — gears trade one for the other. Numbers come from the
 * simulator's own physics (gearTrade.data.ts → lib/mechanics/powertrain.ts), the same as the hill test:
 *   push  = (full-throttle torque − friction) × overall ratio × drivetrain efficiency ÷ tyre radius
 *   speed = engine RPM ÷ overall ratio × tyre circumference
 */

const gears = GEARS.map((_, i) => {
  const g = i + 1
  return { g, wheelTorque: wheelTorqueAt(g), push: pushAt(g), speed: speedAt(g) }
})

const PLOT = { left: 52, right: 448, top: 44, bottom: 210 }
const PUSH_MAX = 800
const SPEED_MAX = 60
const yPush = (n: number) => PLOT.bottom - (n / PUSH_MAX) * (PLOT.bottom - PLOT.top)
const ySpeed = (v: number) => PLOT.bottom - (v / SPEED_MAX) * (PLOT.bottom - PLOT.top)
const slot = (PLOT.right - PLOT.left) / gears.length
const BAR_W = 20

function Bar({ x, top, active, tone }: { x: number; top: number; active: boolean; tone: 'push' | 'speed' }) {
  const h = PLOT.bottom - top
  return (
    <path
      d={`M${x},${PLOT.bottom} L${x},${top + 4} Q${x},${top} ${x + 4},${top} L${x + BAR_W - 4},${top} Q${x + BAR_W},${top} ${x + BAR_W},${top + 4} L${x + BAR_W},${PLOT.bottom} Z`}
      className={tone === 'push' ? 'fill-ignition-400' : 'fill-coolant-400'}
      opacity={active ? 1 : 0.35}
      data-h={h.toFixed(0)}
    />
  )
}

export default function WheelTorque() {
  const [gear, setGear] = useState(1)
  const sel = gears[gear - 1]

  return (
    <DiagramFrame
      stage={
        <svg viewBox="0 0 500 250" className="w-full" role="img" aria-label="Chart of push at the rear tyre and road speed in each gear at the same engine speed" data-push-speed-chart>
          {/* Legend */}
          <rect x={PLOT.left} y={12} width={10} height={10} rx={2} className="fill-ignition-400" />
          <text x={PLOT.left + 16} y={21} className="fill-ink-muted font-mono text-[11px]">Push at the tyre (N)</text>
          <rect x={264} y={12} width={10} height={10} rx={2} className="fill-coolant-400" />
          <text x={280} y={21} className="fill-ink-muted font-mono text-[11px]">{`Road speed at ${PULL_RPM.toLocaleString('en')} RPM (km/h)`}</text>

          {[0, 200, 400, 600, 800].map((n) => (
            <g key={n}>
              <line x1={PLOT.left} x2={PLOT.right} y1={yPush(n)} y2={yPush(n)} strokeWidth={1} className="stroke-line" />
              <text x={PLOT.left - 8} y={yPush(n) + 4} textAnchor="end" className="tabular fill-ignition-300 font-mono text-[10px]">{n}</text>
              <text x={PLOT.right + 8} y={yPush(n) + 4} className="tabular fill-coolant-300 font-mono text-[10px]">{Math.round((n / PUSH_MAX) * SPEED_MAX)}</text>
            </g>
          ))}

          {gears.map((d, i) => {
            const cx = PLOT.left + slot * (i + 0.5)
            const active = d.g === gear
            return (
              <g key={d.g} onPointerEnter={() => setGear(d.g)} onClick={() => setGear(d.g)} className="cursor-pointer">
                <rect x={cx - slot / 2} y={PLOT.top - 10} width={slot} height={PLOT.bottom - PLOT.top + 40} fill="transparent" />
                <Bar x={cx - BAR_W - 2} top={yPush(d.push)} active={active} tone="push" />
                <Bar x={cx + 2} top={ySpeed(d.speed)} active={active} tone="speed" />
                <text x={cx - BAR_W / 2 - 2} y={yPush(d.push) - 6} textAnchor="middle" className={cn('tabular font-mono text-[10px]', active ? 'fill-ignition-300' : 'fill-ink-subtle')}>{Math.round(d.push)}</text>
                <text x={cx + BAR_W / 2 + 2} y={ySpeed(d.speed) - 6} textAnchor="middle" className={cn('tabular font-mono text-[10px]', active ? 'fill-coolant-300' : 'fill-ink-subtle')}>{Math.round(d.speed)}</text>
                <text x={cx} y={PLOT.bottom + 20} textAnchor="middle" className={cn('font-mono text-[11px]', active ? 'fill-ink' : 'fill-ink-muted')}>{`Gear ${d.g}`}</text>
              </g>
            )
          })}
          <line x1={PLOT.left} x2={PLOT.right} y1={PLOT.bottom} y2={PLOT.bottom} strokeWidth={1} className="stroke-line-strong" />
        </svg>
      }
      controls={
        <>
          <div role="group" aria-label="Gear" className="flex gap-1.5">
            {gears.map((d) => (
              <button
                key={d.g}
                type="button"
                aria-pressed={gear === d.g}
                onClick={() => setGear(d.g)}
                className={cn(
                  'h-9 w-12 rounded-lg border font-mono text-sm transition-colors',
                  gear === d.g ? 'border-coolant-500/50 bg-coolant-950 text-coolant-200' : 'border-line text-ink-muted hover:text-ink',
                )}
              >
                {d.g}
              </button>
            ))}
          </div>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Readout label="Overall ratio" value={`${overallRatio(gear).toFixed(1)} : 1`} />
            <Readout label="Torque at wheel" value={`${Math.round(sel.wheelTorque)} N·m`} />
            <Readout label="Push at tyre" value={`${Math.round(sel.push)} N`} tone="caution" />
            <Readout label={`Speed at ${PULL_RPM.toLocaleString('en')} RPM`} value={`${Math.round(sel.speed)} km/h`} tone="coolant" />
          </dl>
        </>
      }
      status={`Gear ${gear}: with the engine at ${PULL_RPM.toLocaleString('en')} RPM, its ${ENGINE_TORQUE.toFixed(1)} N·m becomes about ${Math.round(sel.wheelTorque)} N·m at the rear wheel — a push of ${Math.round(sel.push)} N — and the motorcycle is doing ${Math.round(sel.speed)} km/h. ${
        gear === 1
          ? `First gear pushes hardest, but at this engine speed it only reaches ${Math.round(sel.speed)} km/h.`
          : gear === gears.length
            ? `Top gear pushes ${Math.round(gears[0].push / sel.push * 10) / 10}× less than first, but goes ${Math.round(sel.speed / gears[0].speed * 10) / 10}× faster at the same engine speed.`
            : 'Each higher gear trades push for speed.'
      } Numbers from RideCraft’s simulator (throttle wide open, ~90 % drivetrain efficiency).`}
    />
  )
}
