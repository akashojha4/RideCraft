import { useEffect, useState } from 'react'
import { DiagramFrame } from '@/components/anatomy/DiagramFrame'
import { Readout } from '@/components/simulation/Readouts'
import { sprocketPath } from '@/lib/geometry'
import { PAIRS, TORQUE_IN, TURNS_IN, ratioText, type Pair } from './gearTrade.data'

/*
 * Lesson "Why gears exist": the same engine, two gear pairs. First gear (12 teeth driving 36) and third
 * (20 driving 28) are drawn with their real tooth counts at the same tooth size, so they mesh on the same
 * two shafts (12 + 36 = 20 + 28 = 48: a constant-mesh gearbox). They turn at their true speed ratio. Play
 * runs until the engine side has made 30 turns, counting the turns on each side; the twist arrows are
 * scaled to the torque (the same torque goes in, ratio × more comes out, ignoring small losses).
 */

const MODULE = 4.2 // tooth size: pitch radius = teeth × MODULE ÷ 2
const REV_PER_S = 3 // engine-side turns per second while playing (30 turns in 10 s)
const PANEL_W = 300
const CY = 150

function TwistArrow({ cx, cy, r, torque, clockwise, side }: { cx: number; cy: number; r: number; torque: number; clockwise: boolean; side: 'left' | 'right' }) {
  // A short arc on the outer side of the gear, thicker for more torque, ending in an arrowhead in the turning direction.
  const w = 2 + torque / 9
  const [a0, a1] = side === 'left' ? [140, 220] : [40, -40]
  const rad = (d: number) => (d * Math.PI) / 180
  const p = (d: number) => ({ x: cx + r * Math.cos(rad(d)), y: cy + r * Math.sin(rad(d)) })
  const s0 = p(a0), e = p(a1)
  const t = clockwise ? { x: -Math.sin(rad(a1)), y: Math.cos(rad(a1)) } : { x: Math.sin(rad(a1)), y: -Math.cos(rad(a1)) }
  const n = { x: -t.y, y: t.x }
  const h = 8 + w, hw = 5 + w * 0.7
  const tip = { x: e.x + t.x * h, y: e.y + t.y * h }
  return (
    <g className="text-ignition-400">
      <path d={`M${s0.x.toFixed(1)},${s0.y.toFixed(1)} A${r},${r} 0 0 ${clockwise ? 1 : 0} ${e.x.toFixed(1)},${e.y.toFixed(1)}`} fill="none" strokeWidth={w} className="stroke-current" />
      <path d={`M${tip.x.toFixed(1)},${tip.y.toFixed(1)} L${(e.x + n.x * hw).toFixed(1)},${(e.y + n.y * hw).toFixed(1)} L${(e.x - n.x * hw).toFixed(1)},${(e.y - n.y * hw).toFixed(1)} Z`} className="fill-current" />
    </g>
  )
}

function PairView({ p, x0, angle, turnsIn }: { p: Pair; x0: number; angle: number; turnsIn: number }) {
  const r1 = (p.driving * MODULE) / 2, r2 = (p.driven * MODULE) / 2
  const c1 = { x: x0 + 34 + r1, y: CY }
  const c2 = { x: c1.x + r1 + r2, y: CY }
  const a2 = -angle * (p.driving / p.driven) + 180 - 180 / p.driven // meshing phase: a gap of the driven gear faces the driving tooth
  const turnsOut = turnsIn * (p.driving / p.driven)
  return (
    <g data-gear-pair={p.gear}>
      <text x={x0 + PANEL_W / 2} y={20} textAnchor="middle" className="fill-ink text-[15px] font-semibold">{p.name}</text>
      <text x={x0 + PANEL_W / 2} y={38} textAnchor="middle" className="fill-ink-subtle font-mono text-[11px]">{`${p.driving} teeth → ${p.driven} teeth  ·  ${ratioText(p.ratio)}`}</text>
      <g transform={`translate(${c1.x} ${c1.y}) rotate(${angle.toFixed(2)})`}>
        <path d={sprocketPath(p.driving, r1, 4, 4)} className="fill-surface-overlay stroke-ink-muted" strokeWidth={1.5} />
        <line x1={0} y1={0} x2={r1 - 8} y2={0} strokeWidth={3} className="stroke-ignition-400" />
        <circle r={5} className="fill-ink-subtle" />
      </g>
      <g transform={`translate(${c2.x} ${c2.y}) rotate(${a2.toFixed(2)})`}>
        <path d={sprocketPath(p.driven, r2, 4, 4)} className="fill-surface-overlay stroke-ink-muted" strokeWidth={1.5} />
        <line x1={0} y1={0} x2={r2 - 8} y2={0} strokeWidth={3} className="stroke-coolant-400" />
        <circle r={6} className="fill-ink-subtle" />
      </g>
      <TwistArrow cx={c1.x} cy={c1.y} r={r1 + 12} torque={TORQUE_IN} clockwise side="left" />
      <TwistArrow cx={c2.x} cy={c2.y} r={r2 + 12} torque={p.torqueOut} clockwise={false} side="right" />
      <text x={c1.x} y={CY - r1 - 16} textAnchor="middle" className="fill-ignition-300 font-mono text-[12px] font-semibold">{`${TORQUE_IN} N·m in`}</text>
      <text x={c2.x} y={CY - r2 - 12} textAnchor="middle" className="fill-ignition-300 font-mono text-[12px] font-semibold">{`${p.torqueOut} N·m out`}</text>
      <text x={c1.x} y={252} textAnchor="middle" className="fill-ink-muted text-[11px]">from the engine</text>
      <text x={c2.x} y={252} textAnchor="middle" className="fill-ink-muted text-[11px]">to the rear wheel</text>
      {/* Turn counters */}
      <g className="font-mono" data-turns>
        <text x={c1.x} y={280} textAnchor="middle" className="tabular fill-ink text-[16px]">{turnsIn.toFixed(1)}</text>
        <text x={c1.x} y={296} textAnchor="middle" className="fill-ink-subtle text-[10px]">turns in</text>
        <text x={c2.x} y={280} textAnchor="middle" className="tabular fill-coolant-300 text-[16px]">{turnsOut.toFixed(1)}</text>
        <text x={c2.x} y={296} textAnchor="middle" className="fill-ink-subtle text-[10px]">turns out</text>
      </g>
    </g>
  )
}

export default function GearPair() {
  const [turns, setTurns] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [startTurns, setStartTurns] = useState(0)
  useEffect(() => {
    if (!playing) return
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const next = Math.min(TURNS_IN, startTurns + ((now - t0) / 1000) * REV_PER_S)
      setTurns(next)
      if (next >= TURNS_IN) setPlaying(false)
      else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, startTurns])

  const angle = turns * 360
  const done = turns >= TURNS_IN
  return (
    <DiagramFrame
      stage={
        <svg viewBox={`0 0 ${PANEL_W * 2} 310`} className="w-full" role="img" aria-label={`First gear and third gear pairs turning: after ${turns.toFixed(0)} engine-side turns, first gear's wheel side has turned ${(turns / PAIRS[0].ratio).toFixed(1)} times and third's ${(turns / PAIRS[1].ratio).toFixed(1)} times`} data-gear-pairs>
          <line x1={PANEL_W} x2={PANEL_W} y1={30} y2={300} strokeWidth={1} strokeDasharray="4 6" className="stroke-line" />
          {PAIRS.map((p, i) => <PairView key={p.gear} p={p} x0={i * PANEL_W} angle={angle} turnsIn={turns} />)}
        </svg>
      }
      controls={
        <>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { if (playing) { setPlaying(false); return } const from = done ? 0 : turns; setTurns(from); setStartTurns(from); setPlaying(true) }}
              className="h-9 rounded-lg border border-coolant-500/50 bg-coolant-950 px-4 text-sm text-coolant-200">
              {playing ? 'Pause' : done ? 'Play again' : turns > 0 ? 'Resume' : `Play ${TURNS_IN} turns`}
            </button>
            <button type="button" onClick={() => { setPlaying(false); setTurns(0); setStartTurns(0) }} className="h-9 rounded-lg border border-line px-4 text-sm text-ink-muted hover:text-ink">
              Reset
            </button>
          </div>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Readout label="Into each gearbox pair" value={`${TORQUE_IN} N·m`} />
            <Readout label="First gear out" value={`${PAIRS[0].torqueOut} N·m`} tone="coolant" />
            <Readout label="Third gear out" value={`${PAIRS[1].torqueOut} N·m`} tone="coolant" />
            <Readout label="Engine-side turns" value={turns.toFixed(1)} />
          </dl>
        </>
      }
      status={`First gear: a ${PAIRS[0].driving}-tooth gear drives a ${PAIRS[0].driven}-tooth one, three times bigger. For every ${TURNS_IN} turns going in, the wheel side turns only ${PAIRS[0].turnsOut} — but with three times the twist: ${TORQUE_IN} N·m in, ${PAIRS[0].torqueOut} N·m out. Third gear’s pair is closer in size (${ratioText(PAIRS[1].ratio)}): ${PAIRS[1].turnsOut} turns out, ${PAIRS[1].torqueOut} N·m. Ignoring the small losses in the gears.`}
    />
  )
}
