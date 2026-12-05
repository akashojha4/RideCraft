import { useState } from 'react'
import { DiagramFrame } from '@/components/anatomy/DiagramFrame'
import { useLoopTime } from '@/components/handling/useLoopTime'
import { MotorcycleSideView } from '@/components/motorcycle/MotorcycleSideView'
import { PlaybackControls } from '@/components/simulation/PlaybackControls'
import { Meter, Readout } from '@/components/simulation/Readouts'
import { cn } from '@/lib/cn'

/*
 * Combined braking (CBS): the rear brake control also applies some front brake.
 *
 * A SCHEMATIC, not a particular motorcycle. On many small motorcycles the rear pedal works
 * the rear brake and, through a linking mechanism (a delay/proportioning valve, an equaliser
 * or a mechanical link), also applies part of the front brake. On many scooters the left
 * lever does the same job. How much front brake is added, and when, differs from model to
 * model, so the drawing shows the linked front force only qualitatively — no numbers.
 *
 * The animation presses the pedal, holds it, and releases it. With CBS off, the same press
 * works only the rear brake.
 */

const VIEWBOX = '60 60 690 394'
const GROUND_Y = 440
const FRONT_X = 180
const REAR_X = 600
const PEDAL = { x: 505, y: 358 }
const UNIT = { x: 420, y: 268, w: 72, h: 36 }
const FRONT_CALIPER = { x: 204, y: 312 }
const REAR_BRAKE = { x: 632, y: 378 }
/** Press 0 → 1 over 0.8 s, hold, release. */
const CYCLE = 4
const pedalAt = (t: number) => (t < 0.4 ? 0 : t < 1.2 ? (t - 0.4) / 0.8 : t < 3 ? 1 : t < 3.5 ? 1 - (t - 3) / 0.5 : 0)

function Label({ x, y, children, anchor = 'middle', className }: { x: number; y: number; children: string; anchor?: 'start' | 'middle' | 'end'; className?: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className={cn('font-mono text-[17px]', className ?? 'fill-ink')}>
      {children}
    </text>
  )
}

function ForceArrow({ x, len, className, dashed }: { x: number; len: number; className: string; dashed?: boolean }) {
  if (len < 4) return null
  return (
    <g className={className}>
      <line x1={x} y1={GROUND_Y - 4} x2={x + len} y2={GROUND_Y - 4} strokeWidth={6} strokeDasharray={dashed ? '10 7' : undefined} />
      <path d={`M${x + len - 12},${GROUND_Y - 14} L${x + len},${GROUND_Y - 4} L${x + len - 12},${GROUND_Y + 6}`} fill="none" strokeWidth={6} />
    </g>
  )
}

export default function CbsLayout() {
  const [cbs, setCbs] = useState(true)
  const { clock, t } = useLoopTime(CYCLE)
  const p = pedalAt(t)
  const line = (k: number) => ({ opacity: 0.2 + 0.8 * k })
  // Rear force grows with the pedal; the linked front force is drawn smaller and only qualitative.
  const rearLen = p * 90
  const frontLen = cbs ? p * 60 : 0

  return (
    <DiagramFrame
      stage={
        <div className="relative">
          <MotorcycleSideView title="Combined braking layout" className="opacity-45" />
          <svg viewBox={VIEWBOX} className="pointer-events-none absolute inset-0 h-full w-full" role="img" aria-label={cbs ? `CBS on: the rear pedal, pressed ${Math.round(p * 100)} percent, works the rear brake and part of the front brake` : `CBS off: the rear pedal works only the rear brake`}>
            <g strokeLinecap="round" strokeLinejoin="round" fill="none">
              {/* Front lever's own line to the front caliper (not used here) */}
              <path d={`M300,132 C300,210 250,270 ${FRONT_CALIPER.x},${FRONT_CALIPER.y}`} strokeWidth={4} strokeDasharray="3 7" className="stroke-line-strong" />
              {/* Pedal → CBS unit → rear brake */}
              {cbs ? (
                <>
                  <path d={`M${PEDAL.x},${PEDAL.y} C${PEDAL.x},330 ${UNIT.x + UNIT.w},320 ${UNIT.x + UNIT.w - 10},${UNIT.y + UNIT.h}`} strokeWidth={6} className="stroke-caution-400" style={line(p)} />
                  <path d={`M${UNIT.x + UNIT.w},${UNIT.y + 18} C560,290 610,330 ${REAR_BRAKE.x},${REAR_BRAKE.y}`} strokeWidth={6} className="stroke-caution-400" style={line(p)} />
                  {/* Linked line to the front brake */}
                  <path d={`M${UNIT.x},${UNIT.y + 18} C340,290 260,300 ${FRONT_CALIPER.x},${FRONT_CALIPER.y}`} strokeWidth={6} strokeDasharray="12 8" className="stroke-ignition-400" style={line(p)} />
                </>
              ) : (
                <path d={`M${PEDAL.x},${PEDAL.y} C560,372 600,382 ${REAR_BRAKE.x},${REAR_BRAKE.y}`} strokeWidth={6} className="stroke-caution-400" style={line(p)} />
              )}
            </g>
            {/* Pedal */}
            <circle cx={PEDAL.x} cy={PEDAL.y} r={9 + p * 4} strokeWidth={3} className="fill-caution-400/40 stroke-caution-400" />
            <Label x={PEDAL.x - 6} y={PEDAL.y + 36}>Rear pedal</Label>
            {/* CBS unit */}
            {cbs && (
              <g>
                <rect x={UNIT.x} y={UNIT.y} width={UNIT.w} height={UNIT.h} rx={6} strokeWidth={3} className={cn('fill-surface-raised', p > 0.05 ? 'stroke-ok-400' : 'stroke-ink-muted')} />
                <Label x={UNIT.x + UNIT.w / 2} y={UNIT.y + 24}>CBS</Label>
                <Label x={UNIT.x + UNIT.w / 2} y={UNIT.y - 12} className="fill-ink-muted">linking mechanism</Label>
              </g>
            )}
            {/* Brakes */}
            <circle cx={FRONT_CALIPER.x} cy={FRONT_CALIPER.y} r={11} strokeWidth={3} className={cn('fill-surface-raised', frontLen > 4 ? 'stroke-ignition-400' : 'stroke-line-strong')} />
            <circle cx={REAR_BRAKE.x} cy={REAR_BRAKE.y} r={11} strokeWidth={3} className={cn('fill-surface-raised', rearLen > 4 ? 'stroke-caution-400' : 'stroke-line-strong')} />
            <Label x={FRONT_X} y={120} className={frontLen > 4 ? 'fill-ignition-400' : 'fill-ink-muted'}>{cbs ? 'Front brake (linked)' : 'Front brake'}</Label>
            <Label x={REAR_X + 20} y={120} className={rearLen > 4 ? 'fill-caution-400' : 'fill-ink-muted'}>Rear brake</Label>
            {/* Braking force at each contact patch (the motorcycle faces left, so the force points right, backwards) */}
            <ForceArrow x={FRONT_X} len={frontLen} className="stroke-ignition-400" dashed />
            <ForceArrow x={REAR_X} len={rearLen} className="stroke-caution-400" />
            <Label x={690} y={84} anchor="end" className="fill-ink-subtle">Schematic · layout varies by motorcycle</Label>
          </svg>
        </div>
      }
      controls={
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="Combined braking" className="flex flex-wrap gap-1.5">
              {[
                { on: true, label: 'CBS on' },
                { on: false, label: 'CBS off' },
              ].map((o) => (
                <button key={o.label} type="button" aria-pressed={cbs === o.on} onClick={() => setCbs(o.on)} className={cn('h-8 rounded-lg border px-3 text-sm transition-colors', cbs === o.on ? 'border-caution-500/50 bg-caution-950 text-caution-200' : 'border-line text-ink-muted hover:text-ink')}>
                  {o.label}
                </button>
              ))}
            </div>
            <PlaybackControls clock={clock} />
          </div>
          <Meter label="Rear pedal" value={p} valueText={`${Math.round(p * 100)} %`} />
          <dl className="grid grid-cols-2 gap-4">
            <Readout label="Rear brake" value={p > 0.05 ? 'Applied' : 'Off'} tone={p > 0.05 ? 'caution' : undefined} />
            <Readout label="Front brake" value={cbs && p > 0.05 ? 'Partly applied (linked)' : 'Off'} tone={cbs && p > 0.05 ? 'coolant' : undefined} />
          </dl>
        </>
      }
      status={
        cbs
          ? 'CBS on: pressing only the rear pedal also applies part of the front brake, through a linking mechanism. The front lever still works the front brake on its own. The layout varies: on many motorcycles the pedal is linked to the front, on many scooters the left lever is, and how much front brake is added — and when — differs from model to model. Your handbook explains your motorcycle’s system.'
          : 'CBS off (or a motorcycle without it): the pedal works only the rear brake, and the front brake comes only from the lever.'
      }
    />
  )
}
