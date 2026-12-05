import { useEffect, useState } from 'react'
import { DiagramFrame } from '@/components/anatomy/DiagramFrame'
import { PAIRS, TORQUE_IN, TURNS_IN, ratioText } from './gearTrade.data'

/*
 * Lesson "Why gears exist": the trade in one card. The same torque goes into first and third gear;
 * each shows the torque that comes out and how many times the wheel side turns for 30 engine-side turns.
 * The numbers count up when the card appears (and on Replay), so the comparison reads in sequence.
 */

const COUNT_S = 1.4

export default function GearTrade() {
  const [k, setK] = useState(0)
  const [run, setRun] = useState(0)
  useEffect(() => {
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const x = Math.min(1, (now - t0) / 1000 / COUNT_S)
      setK(1 - (1 - x) ** 3)
      if (x < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run])

  return (
    <DiagramFrame
      stage={
        <div className="mx-auto max-w-xl py-2 text-center" data-gear-trade>
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-ink-subtle">Same engine</div>
          <div className="mt-1 text-lg font-semibold text-ink">{`${TORQUE_IN} N·m into the gearbox`}</div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {PAIRS.map((p) => (
              <div key={p.gear} className="rounded-2xl border border-line bg-surface-overlay/60 p-4">
                <div className="text-base font-semibold text-ink">{p.name}</div>
                <div className="font-mono text-xs text-ink-subtle">{`${p.driving} → ${p.driven} teeth · ${ratioText(p.ratio)}`}</div>
                <div className="mt-4 font-mono text-4xl font-bold tabular text-ignition-400">{Math.round(p.torqueOut * k)}</div>
                <div className="text-xs text-ink-muted">N·m at the wheel side</div>
                <div className="mt-4 font-mono text-4xl font-bold tabular text-coolant-300">{Math.round(p.turnsOut * k)}</div>
                <div className="text-xs text-ink-muted">{`turns out for ${TURNS_IN} in`}</div>
              </div>
            ))}
          </div>
          <div className="mt-5 text-base text-ink">
            <span className="text-ignition-400">Low gears pull.</span> <span className="text-coolant-300">High gears go fast.</span>
          </div>
          <div className="mt-1 text-[11px] text-ink-subtle">Ignoring the small losses in the gears.</div>
        </div>
      }
      controls={
        <button type="button" onClick={() => setRun((r) => r + 1)} className="h-9 rounded-lg border border-line px-4 text-sm text-ink-muted hover:text-ink">
          Replay
        </button>
      }
    />
  )
}
