import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'motion/react'
import { useId, useRef, useState } from 'react'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Slider } from '@/components/ui/Slider'
import { cn } from '@/lib/cn'
import { CLUTCH, clampingForce, plateGap, pushrodTravel } from '@/lib/mechanics/clutch'

const ENGINE_DEG_PER_SEC = 160

/** What the visitor's lever position means, in plain words. */
function story(clamp: number) {
  if (clamp <= 0.001) return { tone: 'text-ok-400', title: 'Disconnected', text: 'The plates are apart. The engine keeps turning but the gearbox doesn’t, so you can change gear, or stop without stalling.' }
  if (clamp < 0.999) return { tone: 'text-ignition-300', title: 'The biting point', text: 'The plates are slipping: some of the engine’s drive gets through. Easing slowly through here is how you move off smoothly.' }
  return { tone: 'text-coolant-300', title: 'Connected', text: 'The springs clamp the plates together, so the engine drives the gearbox and the rear wheel.' }
}

/** One control to try on the home page: pull the clutch and see the engine let go of the gearbox. */
export function TryItSection() {
  const [pull, setPull] = useState(0)
  const clamp = clampingForce(pull / 100)
  const now = story(clamp)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reduceMotion = useReducedMotion()
  const engine = useMotionValue(0)
  const gearbox = useMotionValue(0)
  useAnimationFrame((_, ms) => {
    if (!inView || reduceMotion) return
    const turn = (Math.min(ms, 100) / 1000) * ENGINE_DEG_PER_SEC
    engine.set(engine.get() + turn)
    gearbox.set(gearbox.get() + turn * clamp)
  })

  return (
    <section className="border-y border-line bg-surface-sunken/60 py-16 sm:py-24">
      <Container>
        <div ref={ref} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8">
            <SectionHeading title="Try it: pull the clutch" description="Drag the lever and watch what happens inside. Every lesson works like this." />
            <Slider label="Clutch lever" value={pull} onChange={setPull} valueText={pull === 0 ? 'released' : pull === 100 ? 'fully in' : `${pull} % pulled`} />
            <div className="min-h-32" aria-live="polite">
              <p className={cn('text-xl font-semibold', now.tone)}>{now.title}</p>
              <p className="mt-2 max-w-lg leading-relaxed text-ink-muted">{now.text}</p>
            </div>
          </div>
          <ClutchDrawing gap={(plateGap(pushrodTravel(pull / 100)) / (CLUTCH.pushrodTravel - CLUTCH.engagementTravel)) * 30} engine={engine} gearbox={gearbox} label={`The engine’s plate and the gearbox’s plate, seen from the side: ${now.title.toLowerCase()}`} />
        </div>
      </Container>
    </section>
  )
}

const STRIPE = 30

/** The two halves of a clutch from the side. Stripes running down a part show that it is turning. */
function ClutchDrawing({ gap, engine, gearbox, label }: { gap: number; engine: MotionValue<number>; gearbox: MotionValue<number>; label: string }) {
  return (
    <svg viewBox="0 0 440 270" className="w-full rounded-2xl border border-line bg-surface" role="img" aria-label={label}>
      <g>
        <Turning x={40} y={98} width={130} height={34} turn={engine} className="fill-ignition-500" />
        <Turning x={170} y={35} width={46} height={160} turn={engine} className="fill-ignition-500" />
        <text x={128} y={240} textAnchor="middle" className="fill-ignition-300 text-[17px]">
          Engine
        </text>
      </g>
      <g transform={`translate(${gap} 0)`}>
        <Turning x={217} y={35} width={46} height={160} turn={gearbox} className="fill-coolant-500" />
        <Turning x={263} y={98} width={100} height={34} turn={gearbox} className="fill-coolant-500" />
      </g>
      <text x={312} y={240} textAnchor="middle" className="fill-coolant-300 text-[17px]">
        Gearbox
      </text>
    </svg>
  )
}

function Turning({ x, y, width, height, turn, className }: { x: number; y: number; width: number; height: number; turn: MotionValue<number>; className: string }) {
  const clip = useId()
  const offset = useTransform(turn, (d) => (d / 3) % STRIPE)
  return (
    <g>
      <clipPath id={clip}>
        <rect x={x} y={y} width={width} height={height} rx={5} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect x={x} y={y} width={width} height={height} className={className} />
        <motion.g style={{ y: offset }}>
          {Array.from({ length: Math.ceil(height / STRIPE) + 1 }, (_, i) => (
            <rect key={i} x={x} y={y + (i - 1) * STRIPE} width={width} height={8} className="fill-bg" opacity={0.35} />
          ))}
        </motion.g>
      </g>
    </g>
  )
}
