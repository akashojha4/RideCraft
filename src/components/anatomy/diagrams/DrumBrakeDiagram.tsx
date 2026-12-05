import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Meter, Readout } from '@/components/simulation/Readouts'
import { Slider } from '@/components/ui/Slider'
import { DiagramFrame, DiagramLabel } from '../DiagramFrame'

/*
 * Rear drum brake, seen from the left side of the motorcycle: pedal → rod → cam lever → cam →
 * two shoes → drum. The drum is part of the wheel hub and turns with it; the shoes sit inside
 * on a fixed backing plate, hinged on a pivot pin at the bottom.
 *
 * Pressing the pedal pulls the rod, which turns the cam lever. The flat cam turns and spreads
 * the tops of the shoes apart, so their friction linings press outwards on the inside of the
 * drum. The first 20 % of travel takes up the running clearance (held by the return spring);
 * after that further travel presses the linings harder. No fluid is involved — the force goes
 * through the rod (a cable on some motorcycles) and the leverage of the pedal and cam lever.
 *
 * The drum's turning speed is illustrative only: it slows as the shoes press, to show that the
 * friction is what slows the wheel. The motorcycle travels to the left, so seen from its left
 * side the wheel turns anticlockwise.
 */

const CONTACT = 0.2
const C = { x: 284, y: 138 }
const DRUM_IN = 92
const DRUM_OUT = 106
const LINING_OUT = 89
const LINING_IN = 83
const SHOE_IN = 70
const PIVOT = { x: C.x, y: C.y + 76 }
const CAM = { x: C.x, y: C.y - 76 }
/** Outward swing of each shoe about the pivot pin at full clearance take-up, degrees. */
const SWING = 2.2
const SPIN = 220

const pt = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180
  return { x: C.x + r * Math.cos(a), y: C.y + r * Math.sin(a) }
}

/** An annular sector between radii r1 > r2, from angle a0 to a1 (degrees, y down). */
function sector(r1: number, r2: number, a0: number, a1: number) {
  const p0 = pt(r1, a0)
  const p1 = pt(r1, a1)
  const q1 = pt(r2, a1)
  const q0 = pt(r2, a0)
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0
  return `M${p0.x},${p0.y} A${r1},${r1} 0 ${large} 1 ${p1.x},${p1.y} L${q1.x},${q1.y} A${r2},${r2} 0 ${large} 0 ${q0.x},${q0.y} Z`
}

/** One shoe: web plus friction lining, spanning a0..a1 on one side. */
function Shoe({ a0, a1, swing, glow }: { a0: number; a1: number; swing: number; glow: number }) {
  return (
    <g transform={`rotate(${swing} ${PIVOT.x} ${PIVOT.y})`}>
      <path d={sector(LINING_IN, SHOE_IN, a0, a1)} className="fill-surface-overlay stroke-line-strong" />
      <path d={sector(LINING_OUT, LINING_IN, a0 + 4, a1 - 4)} className="fill-coolant-950 stroke-coolant-300" />
      <path d={sector(LINING_OUT, LINING_IN, a0 + 4, a1 - 4)} className="fill-caution-400" style={{ opacity: glow }} />
    </g>
  )
}

export default function DrumBrakeDiagram() {
  const [travel, setTravel] = useState(0)
  const p = travel / 100
  const take = Math.min(p / CONTACT, 1)
  const force = p <= CONTACT ? 0 : (p - CONTACT) / (1 - CONTACT)
  const swing = take * SWING
  const camTurn = p * 28

  // Drum rotation, driven per frame without re-rendering; it slows as the shoes press.
  const reduceMotion = useReducedMotion()
  const angle = useMotionValue(0)
  const forceRef = useRef(force)
  useEffect(() => {
    forceRef.current = force
  }, [force])
  useAnimationFrame((_, delta) => {
    if (reduceMotion) return
    angle.set((angle.get() - (Math.min(delta, 100) / 1000) * SPIN * (1 - 0.85 * forceRef.current)) % 360)
  })
  const drumTransform = useTransform(angle, (a) => `rotate(${a} ${C.x} ${C.y})`)

  // Pedal (pivot at 70,210) swings down; the rod runs from it to the cam lever's end.
  const pedalAngle = p * 16
  const lever = { x: CAM.x - 46 * Math.cos(((24 + camTurn) * Math.PI) / 180), y: CAM.y - 46 * Math.sin(((24 + camTurn) * Math.PI) / 180) }
  const a = (-pedalAngle * Math.PI) / 180
  const arm = { x: 70 + 30 * Math.sin(a), y: 210 - 30 * Math.cos(a) }

  const status =
    p === 0
      ? 'Pedal released: the return spring holds the two shoes just clear of the drum, which turns freely with the wheel.'
      : p <= CONTACT
        ? 'Taking up the clearance: the rod turns the cam, and the cam spreads the tops of the shoes apart, hinging on the pivot pin at the bottom.'
        : 'Linings pressing on the drum. The shoes push outwards against the inside of the turning drum, and friction turns the wheel’s energy of motion into heat. The force comes through the rod and the leverage of the pedal and cam — there is no fluid. Under braking the rear tyre carries less load, so a firm press locks it easily: press smoothly.'

  return (
    <DiagramFrame
      stage={
        <svg viewBox="0 0 480 268" className="w-full" role="img" aria-label={`Rear drum brake, ${travel} percent applied`}>
          <g strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round">
            {/* Pedal and rod */}
            <g transform={`rotate(${-pedalAngle} 70 210)`}>
              <path d="M70,210 L70,180 M70,210 L18,224 M10,218 L26,230" fill="none" strokeWidth={6} className="stroke-ignition-400" />
            </g>
            <circle cx={70} cy={210} r={4} className="fill-bg stroke-ink-subtle" />
            <line x1={arm.x} y1={arm.y} x2={lever.x} y2={lever.y} strokeWidth={3} className="stroke-ink-subtle" />

            {/* Drum (turns with the wheel) */}
            <motion.g transform={drumTransform}>
              <circle cx={C.x} cy={C.y} r={(DRUM_OUT + DRUM_IN) / 2} fill="none" strokeWidth={DRUM_OUT - DRUM_IN} className="stroke-ink-subtle" />
              {Array.from({ length: 12 }, (_, i) => {
                const o = pt(DRUM_OUT + 6, i * 30)
                const q = pt(DRUM_OUT, i * 30)
                return <line key={i} x1={q.x} y1={q.y} x2={o.x} y2={o.y} strokeWidth={3} className="stroke-ink-muted" />
              })}
            </motion.g>
            {/* Inside of the drum warming where the linings rub */}
            <path d={sector(DRUM_IN, DRUM_IN - 3, 110, 250)} className="fill-caution-400" style={{ opacity: force * 0.8 }} />
            <path d={sector(DRUM_IN, DRUM_IN - 3, -70, 70)} className="fill-caution-400" style={{ opacity: force * 0.8 }} />

            {/* Backing plate (fixed) */}
            <circle cx={C.x} cy={C.y} r={SHOE_IN - 4} className="fill-surface-sunken stroke-line" />
            <circle cx={C.x} cy={C.y} r={9} className="fill-surface-raised stroke-line-strong" />

            {/* Shoes, hinged on the pivot pin */}
            <Shoe a0={112} a1={248} swing={swing} glow={force * 0.5} />
            <Shoe a0={-68} a1={68} swing={-swing} glow={force * 0.5} />

            {/* Return spring between the tops of the shoes */}
            <path
              d={(() => {
                const l = pt(SHOE_IN + 2, 236)
                const r = pt(SHOE_IN + 2, -56)
                const lx = l.x - swing * 1.4
                const rx = r.x + swing * 1.4
                const n = 7
                let d = `M${lx},${l.y}`
                for (let i = 1; i < n; i++) d += ` L${lx + ((rx - lx) * i) / n},${l.y + (i % 2 ? -5 : 5)}`
                return `${d} L${rx},${r.y}`
              })()}
              fill="none"
              strokeWidth={1.5}
              className="stroke-ink-muted"
            />

            {/* Cam and its lever */}
            <g transform={`rotate(${camTurn} ${CAM.x} ${CAM.y})`}>
              <rect x={CAM.x - 9} y={CAM.y - 5} width={18} height={10} rx={3} className="fill-surface-raised stroke-ignition-400" />
            </g>
            <line x1={CAM.x} y1={CAM.y} x2={lever.x} y2={lever.y} strokeWidth={5} className="stroke-ignition-400" />
            <circle cx={CAM.x} cy={CAM.y} r={3} className="fill-bg stroke-ink-subtle" />
            {/* Pivot pin */}
            <circle cx={PIVOT.x} cy={PIVOT.y} r={6} className="fill-surface-raised stroke-line-strong" />

            <DiagramLabel x={6} y={252} tone="ignition">Pedal (right foot)</DiagramLabel>
            <DiagramLabel x={150} y={118} anchor="middle">Rod</DiagramLabel>
            <DiagramLabel x={CAM.x - 52} y={CAM.y - 26} anchor="end" tone="ignition">Cam lever</DiagramLabel>
            <DiagramLabel x={CAM.x + 14} y={CAM.y + 4}>Cam</DiagramLabel>
            <DiagramLabel x={C.x} y={C.y + 32} anchor="middle" tone="coolant">Shoes &amp; linings</DiagramLabel>
            <DiagramLabel x={PIVOT.x} y={PIVOT.y - 14} anchor="middle">Pivot pin</DiagramLabel>
            <DiagramLabel x={C.x + DRUM_OUT + 14} y={C.y - 16}>Drum:</DiagramLabel>
            <DiagramLabel x={C.x + DRUM_OUT + 14} y={C.y}>turns with</DiagramLabel>
            <DiagramLabel x={C.x + DRUM_OUT + 14} y={C.y + 16}>the wheel</DiagramLabel>
            <DiagramLabel x={C.x} y={C.y - 34} anchor="middle">Return spring</DiagramLabel>
          </g>
        </svg>
      }
      controls={
        <>
          <Slider label="Press the pedal" value={travel} onChange={setTravel} valueText={`${travel} %`} />
          <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
            <Meter label="Lining pressure on the drum" value={force} tone="ok" />
            <dl>
              <Readout label="Linkage" value="Rod (no fluid)" tone="coolant" />
            </dl>
          </div>
        </>
      }
      status={status}
    />
  )
}
