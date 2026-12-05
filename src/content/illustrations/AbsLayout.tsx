import { useMemo, useState } from 'react'
import { DiagramFrame } from '@/components/anatomy/DiagramFrame'
import { useLoopTime } from '@/components/handling/useLoopTime'
import { MotorcycleSideView } from '@/components/motorcycle/MotorcycleSideView'
import { PlaybackControls } from '@/components/simulation/PlaybackControls'
import { Meter, Readout } from '@/components/simulation/Readouts'
import { cn } from '@/lib/cn'
import { GRIP } from '@/lib/mechanics/braking'
import { brakeStop, type SlipSample } from '@/lib/mechanics/tyre'

/*
 * Mechanics lesson 12 (ABS): where the parts sit, and which brakes they control.
 *
 * Wheel-speed sensors read a toothed ring that turns with each wheel. The ABS unit (control
 * unit plus hydraulic modulator) sits in the brake line between the lever or pedal and the
 * caliper. Single-channel ABS has a sensor and a modulated line at the front only; the rear
 * brake works directly, so it can still lock. Dual-channel ABS covers both wheels. Cornering
 * ABS adds a lean-angle sensor (IMU) so the unit can limit the brake force when leaned.
 *
 * The animation is a full-force stop from 50 km/h on a dry road. Each wheel's speed and brake
 * pressure come from the same wheel-slip model as the ABS chart (tyre.ts, `brakeStop`), run
 * with ABS on for a modulated wheel and off for a direct one. Each wheel is run on its own, so
 * the two traces are illustrative rather than a coupled two-wheel simulation.
 *
 * The loop starts with a short stretch of plain riding, then the rider squeezes the lever
 * firmly and HOLDS it: the rider's input never changes. Everything that follows — the wheel
 * slowing faster than the motorcycle, the pressure easing, the wheel spinning back up, the
 * pressure being re-applied — is done by the ABS unit on its own. The phase banner names each
 * stage for the front wheel, so a beginner doesn't mistake it for a release-and-reapply
 * technique (the rider never pumps the lever).
 */

type Mode = 'single' | 'dual' | 'cornering'

const V0 = 50 / 3.6
const VIEWBOX = '60 60 690 394'
const FRONT = { x: 180, y: 352 }
const REAR = { x: 600, y: 352 }
const UNIT = { x: 392, y: 236, w: 60, h: 36 }
const IMU = { x: 492, y: 176, w: 44, h: 26 }
const FRONT_SENSOR = { x: 160, y: 316 }
const REAR_SENSOR = { x: 620, y: 316 }
/** Visual slow-down of the tone rings so their teeth stay readable. */
const RING_SCALE = 0.08
/** Plain riding before the brake goes on, s. */
const PRE = 0.8
/** Road markings, px per metre travelled (visual only). */
const ROAD_PX = 26

const modes: { id: Mode; label: string }[] = [
  { id: 'single', label: 'Single-channel' },
  { id: 'dual', label: 'Dual-channel' },
  { id: 'cornering', label: 'Cornering ABS' },
]

/** Sample at time t, with the tone ring's turned angle (degrees) accumulated to that point. */
function withAngles(samples: SlipSample[]) {
  let angle = 0
  return samples.map((s, i) => {
    if (i > 0) angle += ((s.wheel * (s.t - samples[i - 1].t)) / 0.3) * (180 / Math.PI) * RING_SCALE
    return { ...s, angle }
  })
}

function at<T extends { t: number }>(samples: T[], t: number) {
  let lo = 0
  let hi = samples.length - 1
  if (t >= samples[hi].t) return { s: samples[hi], prev: samples[Math.max(0, hi - 2)], done: true }
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (samples[mid].t <= t) lo = mid
    else hi = mid
  }
  return { s: samples[lo], prev: samples[Math.max(0, lo - 2)], done: false }
}

function ToneRing({ x, y, angle, active }: { x: number; y: number; angle: number; active: boolean }) {
  return (
    <g transform={`rotate(${-angle} ${x} ${y})`}>
      <circle cx={x} cy={y} r={30} fill="none" strokeWidth={7} strokeDasharray="5 5" className={active ? 'stroke-coolant-300' : 'stroke-line-strong'} />
    </g>
  )
}

function Label({ x, y, children, anchor = 'middle', tone = 'ink' }: { x: number; y: number; children: string; anchor?: 'start' | 'middle' | 'end'; tone?: 'ink' | 'coolant' | 'muted' }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className={cn('font-mono text-[17px]', tone === 'coolant' ? 'fill-coolant-300' : tone === 'muted' ? 'fill-ink-muted' : 'fill-ink')}>
      {children}
    </text>
  )
}

export default function AbsLayout() {
  const [mode, setMode] = useState<Mode>('single')
  const rearAbs = mode !== 'single'
  const front = useMemo(() => withAngles(brakeStop(V0, GRIP.dry, true).samples), [])
  const rear = useMemo(() => withAngles(brakeStop(V0, GRIP.dry, rearAbs).samples), [rearAbs])
  const duration = PRE + Math.max(front[front.length - 1].t, rear[rear.length - 1].t)
  const { clock, t } = useLoopTime(duration, 1.5)
  const tb = t - PRE
  const braking = tb >= 0
  /** First moment ABS lowers the front pressure. */
  const firstRelease = useMemo(() => front.find((s, i) => i > 0 && s.torque < front[i - 1].torque - 0.001)?.t ?? Infinity, [front])

  const f = at(front, Math.max(0, tb))
  const r = at(rear, Math.max(0, tb))
  const bike = f.s.v
  const rearWheel = Math.min(r.s.wheel, bike)
  const frontReleasing = f.s.torque < f.prev.torque - 0.001
  const rearReleasing = rearAbs && r.s.torque < r.prev.torque - 0.001
  const rearLocked = !f.done && rearWheel < 0.3 && bike > 1
  const kmh = (v: number) => `${Math.round(v * 3.6)} km/h`
  const travelled = braking ? V0 * PRE + f.s.distance : V0 * t
  const phase: 'rolling' | 'braking' | 'warning' | 'easing' | 'recover' | 'reapply' | 'stopped' = !braking
    ? 'rolling'
    : f.done
      ? 'stopped'
      : frontReleasing
        ? f.s.slip >= 0.1
          ? 'easing'
          : 'recover'
        : f.s.slip > 0.1
          ? 'warning'
          : tb > firstRelease
            ? 'reapply'
            : 'braking'
  const phaseText = {
    rolling: 'Riding at 50 km/h, no brake yet',
    braking: 'Rider squeezes firmly and holds',
    warning: 'Wheel slowing faster than the bike: about to lock',
    easing: 'ABS detects it and reduces the pressure',
    recover: 'Pressure low: the wheel speed recovers',
    reapply: 'Wheel back up to speed: ABS re-applies the pressure',
    stopped: 'Stopped: the wheel never stayed locked',
  }[phase]
  const phaseTone = phase === 'warning' ? 'fill-caution-400' : phase === 'recover' ? 'fill-coolant-300' : phase === 'easing' || phase === 'reapply' || phase === 'stopped' ? 'fill-ok-400' : 'fill-ink'
  /** The five steps of one ABS cycle, lit as they happen. */
  const steps = ['Wheel nears lock', 'ABS detects', 'Pressure reduced', 'Wheel speed recovers', 'Pressure re-applied']
  const lit = { warning: [0], easing: [1, 2], recover: [3], reapply: [4] }[phase as 'warning' | 'easing' | 'recover' | 'reapply'] ?? []
  const line = (pressure: number) => ({ opacity: 0.25 + 0.75 * pressure })

  const status = {
    single:
      'Single-channel ABS: only the front brake runs through the ABS unit, and only the front wheel has a speed sensor. The rear brake works directly, so a hard press on the pedal can still lock the rear wheel — watch it stop turning. Many smaller motorcycles use this layout; your handbook says which you have.',
    dual: 'Dual-channel ABS: both brakes run through the ABS unit and both wheels have speed sensors, so neither wheel stays locked. When a sensor sees its wheel slowing far faster than the motorcycle could, the unit briefly lowers that brake’s pressure, lets the wheel spin back up, then re-applies it — many times a second.',
    cornering:
      'Cornering ABS adds a lean-angle sensor (an IMU) next to the ABS unit, so it can limit the braking force when the motorcycle is leaned. It is fitted to some higher-end motorcycles. It still can’t create grip: braking while leaned uses grip the tyres need for turning.',
  }[mode]

  return (
    <DiagramFrame
      stage={
        <div className="relative">
          <MotorcycleSideView title="ABS layout" className="opacity-45" />
          <svg viewBox={VIEWBOX} className="pointer-events-none absolute inset-0 h-full w-full" role="img" aria-label={`${mode === 'cornering' ? 'Cornering' : modes.find((m) => m.id === mode)!.label} ABS: front wheel ${kmh(f.s.wheel)}, rear wheel ${kmh(rearWheel)}`}>
            <g strokeLinecap="round" strokeLinejoin="round">
              {/* Road markings move with the motorcycle (it faces left) */}
              <line x1={60} x2={750} y1={448} y2={448} strokeWidth={4} strokeDasharray="26 22" strokeDashoffset={-travelled * ROAD_PX} className="stroke-line-strong" />
              {/* Phase of the front wheel */}
              <text x={70} y={92} className={cn('font-mono text-[21px]', phaseTone)}>{phaseText}</text>
              {(phase === 'warning' || phase === 'easing' || phase === 'recover') && <circle cx={FRONT.x} cy={FRONT.y} r={52} fill="none" strokeWidth={5} className={phase === 'warning' ? 'stroke-caution-400' : phase === 'recover' ? 'stroke-coolant-300' : 'stroke-ok-400'} />}
              {/* Tone rings and wheel-speed sensors */}
              <ToneRing x={FRONT.x} y={FRONT.y} angle={f.s.angle} active />
              <ToneRing x={REAR.x} y={REAR.y} angle={r.s.angle} active={rearAbs} />
              <rect x={FRONT_SENSOR.x - 8} y={FRONT_SENSOR.y - 8} width={16} height={16} rx={3} className="fill-coolant-400" />
              {rearAbs && <rect x={REAR_SENSOR.x - 8} y={REAR_SENSOR.y - 8} width={16} height={16} rx={3} className="fill-coolant-400" />}
              {/* Sensor wires */}
              <path d={`M${FRONT_SENSOR.x},${FRONT_SENSOR.y} C200,250 320,250 ${UNIT.x},${UNIT.y + 10}`} fill="none" strokeWidth={2} strokeDasharray="4 5" className="stroke-coolant-300" />
              {rearAbs && <path d={`M${REAR_SENSOR.x},${REAR_SENSOR.y} C580,250 500,250 ${UNIT.x + UNIT.w},${UNIT.y + 10}`} fill="none" strokeWidth={2} strokeDasharray="4 5" className="stroke-coolant-300" />}

              {/* Front brake line: lever → ABS unit → caliper */}
              <path d={`M300,132 C340,170 372,200 ${UNIT.x + 8},${UNIT.y}`} fill="none" strokeWidth={6} className="stroke-ignition-400" style={line(f.done || !braking ? 0 : 1)} />
              <path d={`M${UNIT.x},${UNIT.y + UNIT.h - 6} C320,290 250,296 204,312`} fill="none" strokeWidth={6} className="stroke-ignition-400" style={line(f.done || !braking ? 0 : f.s.torque)} />

              {/* Rear brake line: pedal → (ABS unit) → caliper */}
              {rearAbs ? (
                <>
                  <path d={`M505,358 C480,320 470,290 ${UNIT.x + UNIT.w - 8},${UNIT.y + UNIT.h}`} fill="none" strokeWidth={6} className="stroke-caution-400" style={line(r.done ? 0 : 1)} />
                  <path d={`M${UNIT.x + UNIT.w},${UNIT.y + UNIT.h - 6} C540,300 610,330 632,378`} fill="none" strokeWidth={6} className="stroke-caution-400" style={line(r.done ? 0 : r.s.torque)} />
                </>
              ) : (
                <path d="M505,358 C560,372 600,382 632,378" fill="none" strokeWidth={6} className="stroke-caution-400" style={line(r.done ? 0 : r.s.torque)} />
              )}

              {/* ABS unit */}
              <rect x={UNIT.x} y={UNIT.y} width={UNIT.w} height={UNIT.h} rx={6} strokeWidth={3} className={cn('fill-surface-raised', frontReleasing || rearReleasing ? 'stroke-ok-400' : 'stroke-coolant-400')} />
              <Label x={UNIT.x + UNIT.w / 2} y={UNIT.y + 24}>ABS</Label>
              <Label x={UNIT.x + UNIT.w / 2} y={UNIT.y - 12} tone="coolant">ABS unit</Label>

              {mode === 'cornering' && (
                <>
                  <rect x={IMU.x} y={IMU.y} width={IMU.w} height={IMU.h} rx={5} strokeWidth={3} className="fill-surface-raised stroke-coolant-400" />
                  <line x1={IMU.x} y1={IMU.y + IMU.h / 2} x2={UNIT.x + UNIT.w} y2={UNIT.y + 12} strokeWidth={2} strokeDasharray="4 5" className="stroke-coolant-300" />
                  <Label x={IMU.x + IMU.w / 2} y={IMU.y - 10} tone="coolant">Lean sensor</Label>
                </>
              )}

              <Label x={FRONT_SENSOR.x - 14} y={FRONT_SENSOR.y - 30} anchor="middle" tone="coolant">Wheel sensor</Label>
              {rearAbs && <Label x={REAR_SENSOR.x + 14} y={REAR_SENSOR.y - 30} anchor="middle" tone="coolant">Wheel sensor</Label>}
              <Label x={300} y={112} tone="muted">Lever</Label>
              <Label x={505} y={402} tone="muted">Pedal</Label>
              {rearLocked && (
                <Label x={REAR.x} y={REAR.y + 6} anchor="middle">LOCKED</Label>
              )}
            </g>
          </svg>
        </div>
      }
      controls={
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="ABS type" className="flex flex-wrap gap-1.5">
              {modes.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={mode === m.id}
                  onClick={() => setMode(m.id)}
                  className={cn('h-8 rounded-lg border px-3 text-sm transition-colors', mode === m.id ? 'border-coolant-500/50 bg-coolant-950 text-coolant-200' : 'border-line text-ink-muted hover:text-ink')}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <PlaybackControls clock={clock} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Meter label="Motorcycle" value={bike / V0} valueText={kmh(bike)} />
            <Meter label="Front wheel" value={f.s.wheel / V0} valueText={kmh(f.s.wheel)} tone="ok" />
            <Meter label="Rear wheel" value={rearWheel / V0} valueText={kmh(rearWheel)} tone={rearLocked ? 'ignition' : 'ok'} />
          </div>
          <ol aria-label="One ABS cycle" className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
            {steps.map((label, i) => (
              <li key={label} className={cn('rounded-lg border px-2 py-1.5 text-xs transition-colors', lit.includes(i) ? (i === 0 ? 'border-caution-500/60 bg-caution-950 text-caution-400' : i === 3 ? 'border-coolant-500/60 bg-coolant-950 text-coolant-200' : 'border-ok-500/60 bg-ok-950 text-ok-300') : 'border-line text-ink-subtle')}>
                <span className="font-mono">{i + 1}</span> {label}
              </li>
            ))}
          </ol>
          <div className="grid gap-4 sm:grid-cols-2">
            <Meter label="Rider’s lever (front)" value={braking && !f.done ? 1 : 0} valueText={braking && !f.done ? 'Squeezed firmly, held' : 'Off'} tone="ignition" />
            <Meter label="Front brake pressure (set by ABS)" value={braking && !f.done ? f.s.torque : 0} valueText={braking && !f.done ? `${Math.round(f.s.torque * 100)} %${frontReleasing ? ' · easing' : ''}` : '0 %'} tone={frontReleasing ? 'ok' : 'ignition'} />
          </div>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <Readout label="Front brake" value={!braking || f.done ? 'Off' : frontReleasing ? 'ABS easing pressure' : 'Pressure held'} tone={frontReleasing ? 'ok' : 'ink'} />
            <Readout label="Rear brake" value={!braking || f.done ? 'Off' : rearLocked ? 'Wheel locked' : rearReleasing ? 'ABS easing pressure' : rearAbs ? 'Pressure held' : 'Direct (no ABS)'} tone={rearLocked ? 'danger' : rearReleasing ? 'ok' : 'ink'} />
            <Readout label="Stop" value="50 km/h, dry, full force" />
          </dl>
        </>
      }
      status={`${status} Notice that the rider’s lever stays squeezed the whole time: the easing and re-applying is done by the ABS unit, automatically. With ABS, squeeze firmly and hold — don’t pump the lever yourself. ABS can’t give the tyres more grip than the road allows, and it doesn’t guarantee a shorter stop.`}
    />
  )
}
