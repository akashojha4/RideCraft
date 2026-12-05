import { useMemo, useState } from 'react'
import { DiagramFrame } from '@/components/anatomy/DiagramFrame'
import { LineChart } from '@/components/charts/LineChart'
import { Readout } from '@/components/simulation/Readouts'
import { cn } from '@/lib/cn'
import { GRIP } from '@/lib/mechanics/braking'
import { brakeStop } from '@/lib/mechanics/tyre'

/*
 * Mechanics lesson 12: what ABS does, in the first second and a half of a full-force stop
 * from 50 km/h (wheel-slip model, tyre.ts). Without ABS the wheel speed collapses to zero
 * within a fraction of a second: the tyre slides at its lower, locked grip and can't
 * steer. With ABS, sensors see the wheel slowing far faster than the motorcycle could,
 * the modulator releases pressure, the wheel spins back up, and pressure is re-applied —
 * keeping the tyre near its peak grip, around 12 % slip.
 */

const V0 = 50 / 3.6
const WINDOW = 1.5

export default function AbsCycle() {
  const [abs, setAbs] = useState(true)
  const [wet, setWet] = useState(false)
  const peak = wet ? GRIP.wet : GRIP.dry
  const run = useMemo(() => brakeStop(V0, peak, abs), [peak, abs])
  const other = useMemo(() => brakeStop(V0, peak, !abs), [peak, abs])
  const win = run.samples.filter((s) => s.t <= WINDOW)
  /** Moments the ABS unit is lowering the pressure (for the shaded bands). */
  const bands = useMemo(() => {
    if (!abs) return []
    const out: { from: number; to: number; tone: 'coolant' }[] = []
    let start: number | null = null
    win.forEach((s, i) => {
      const down = i > 0 && s.torque < win[i - 1].torque - 0.001
      if (down && start === null) start = s.t
      if (!down && start !== null) { out.push({ from: start, to: s.t, tone: 'coolant' }); start = null }
    })
    return out
  }, [abs, win])
  /**
   * The first ABS cycle, numbered: 1 the wheel nears lock (slip passes 10 %), 2–3 ABS detects it
   * and the pressure falls, 4 the wheel speed recovers (while the pressure is low), 5 the
   * pressure is re-applied. Wheel-speed recovery (speed chart) and re-applying pressure
   * (pressure chart) are separate moments.
   */
  const cycle = useMemo(() => {
    if (!abs) return null
    const i1 = win.findIndex((s) => s.slip > 0.1)
    const i2 = win.findIndex((s, i) => i > 0 && s.torque < win[i - 1].torque - 0.001)
    if (i1 < 0 || i2 < 0) return null
    let i5 = i2
    while (i5 + 1 < win.length && win[i5 + 1].torque <= win[i5].torque + 0.0005) i5++
    let iw = i2
    for (let i = i2; i <= i5; i++) if (win[i].wheel < win[iw].wheel) iw = i
    const i4 = Math.min(i5, iw + Math.max(1, Math.round((i5 - iw) * 0.6)))
    const i3 = Math.round((i2 + i5) / 2)
    const i5b = Math.min(win.length - 1, i5 + Math.max(2, Math.round((i5 - i2) * 0.6)))
    const ratio = (i: number) => (win[i].wheel / win[i].v) * 100
    const pct = (i: number) => win[i].torque * 100
    const from = Math.max(0, i1 - Math.round((i2 - i1) * 3) - 4)
    const to = Math.min(win.length - 1, i5b + 3)
    const part = win.slice(from, to + 1)
    return {
      x0: win[from].t,
      x1: win[to].t,
      wheel: part.map((s) => [s.t, (s.wheel / s.v) * 100] as [number, number]),
      pressure: part.map((s) => [s.t, s.torque * 100] as [number, number]),
      pins: [
        { x: win[i1].t, y: ratio(i1), label: '1', tone: 'danger' as const },
        { x: win[i2].t, y: pct(i2), label: '2', tone: 'ignition' as const },
        { x: win[i3].t, y: pct(i3), label: '3', tone: 'ignition' as const },
        { x: win[i4].t, y: ratio(i4), label: '4', tone: 'coolant' as const },
        { x: win[i5b].t, y: pct(i5b), label: '5', tone: 'ignition' as const },
      ],
    }
  }, [abs, win])
  const releases = win.reduce((n, s, i) => (i > 0 && s.torque < win[i - 1].torque - 0.001 && !(win[i - 1].torque < win[Math.max(0, i - 2)].torque - 0.001) ? n + 1 : n), 0)

  return (
    <DiagramFrame
      stage={
        <div className="grid gap-4 sm:grid-cols-2">
          <LineChart
            label={`Road speed and wheel speed during a full-force stop ${abs ? 'with' : 'without'} ABS`}
            height={200}
            x={{ min: 0, max: WINDOW, ticks: [0, 0.5, 1, 1.5], label: 'time, s', format: (v) => `${v}` }}
            y={{ min: 0, max: 50, ticks: [0, 25, 50], label: 'speed, km/h' }}
            bands={bands}
            series={[
              { id: 'road', label: 'Motorcycle', points: win.map((s) => [s.t, s.v * 3.6]), tone: 'muted' },
              { id: 'wheel', label: 'Wheel', points: win.map((s) => [s.t, s.wheel * 3.6]), tone: abs ? 'coolant' : 'danger' },
            ]}
            valueFormat={(v) => `${v.toFixed(0)} km/h`}
          />
          <LineChart
            label="Rider's lever and the brake pressure at the caliper"
            height={200}
            bands={bands}
            x={{ min: 0, max: WINDOW, ticks: [0, 0.5, 1, 1.5], label: 'time, s', format: (v) => `${v}` }}
            y={{ min: 0, max: 105, ticks: [0, 50, 100], label: 'brake pressure, %', format: (v) => `${v}` }}
            series={[
              { id: 'lever', label: 'Lever (held)', points: [[0, 100], [WINDOW, 100]], tone: 'muted', dashed: true },
              { id: 'pressure', label: abs ? 'ABS pressure' : 'Pressure', points: win.map((s) => [s.t, s.torque * 100]), tone: 'ignition' },
            ]}
            valueFormat={(v) => `${v.toFixed(0)} %`}
          />
          {cycle && (
            <div className="sm:col-span-2">
              <LineChart
                label="One ABS cycle, zoomed in: wheel speed and brake pressure"
                height={170}
                x={{ min: cycle.x0, max: cycle.x1, ticks: [cycle.x0, cycle.x1], label: 'one cycle (a fraction of a second)', format: () => '' }}
                y={{ min: 0, max: 105, ticks: [0, 50, 100], label: '% (wheel: of bike speed)', format: (v) => `${v}` }}
                pins={cycle.pins}
                series={[
                  { id: 'lever', label: 'Lever (held)', points: [[cycle.x0, 100], [cycle.x1, 100]], tone: 'muted', dashed: true },
                  { id: 'wheel', label: 'Wheel speed', points: cycle.wheel, tone: 'coolant' },
                  { id: 'pressure', label: 'ABS pressure', points: cycle.pressure, tone: 'ignition' },
                ]}
                valueFormat={(v) => `${v.toFixed(0)} %`}
              />
            </div>
          )}
          {cycle && (
            <p className="text-xs text-ink-muted sm:col-span-2">
              <span className="text-ink">One cycle:</span> 1 wheel nears lock · 2 ABS detects it · 3 pressure reduced · 4 wheel speed recovers · 5 pressure re-applied — all automatic; the rider just keeps squeezing.
            </p>
          )}
        </div>
      }
      controls={
        <>
          <div className="flex flex-wrap gap-2">
            {[
              [abs, setAbs, 'ABS'],
              [wet, setWet, 'Wet road'],
            ].map(([on, set, label]) => (
              <button key={label as string} type="button" role="switch" aria-checked={on as boolean} onClick={() => (set as (v: boolean) => void)(!on)} className={cn('h-8 rounded-lg border px-3 text-sm', on ? 'border-coolant-500/50 bg-coolant-950 text-coolant-200' : 'border-line text-ink-muted hover:text-ink')}>
                {label as string} {on ? 'ON' : 'OFF'}
              </button>
            ))}
          </div>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Readout label="Stopping distance" value={`${run.distance.toFixed(1)} m`} tone={abs ? 'ok' : 'danger'} />
            <Readout label={abs ? 'Without ABS' : 'With ABS'} value={`${other.distance.toFixed(1)} m`} />
            <Readout label="Peak wheel slip" value={`${Math.round(Math.min(1, Math.max(...run.samples.map((s) => s.slip))) * 100)} %`} />
            <Readout label="Pressure releases in 1.5 s" value={abs ? String(releases) : '—'} />
          </dl>
        </>
      }
      status={
        abs
          ? `The rider’s lever stays squeezed (dashed line), yet the pressure at the caliper dips and recovers over and over: the shaded moments are the ABS unit easing the pressure as the wheel starts to lock, then re-applying it (${releases} cycles in the first 1.5 s here; real systems can cycle many times a second). The tyre keeps rolling near its peak grip, so it can still steer. In this model the stop takes ${run.distance.toFixed(1)} m against ${other.distance.toFixed(1)} m locked — but ABS doesn’t always shorten a stop (on loose gravel it can be longer), and it can’t add grip.`
          : `Without ABS the wheel locks within ${(run.samples.find((s) => s.wheel < 0.5)?.t ?? 0).toFixed(2)} s and slides at its lower, locked grip. A sliding front tyre can’t steer or keep the motorcycle upright. In this model the stop takes ${run.distance.toFixed(1)} m (${other.distance.toFixed(1)} m with ABS).`
      }
    />
  )
}
