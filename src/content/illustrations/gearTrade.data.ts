import { GEARS, PRIMARY_RATIO, rpmAtSpeed } from '@/lib/mechanics/gearbox'
import { EFFICIENCY, WHEEL_RADIUS, frictionTorque, fullThrottleTorque, overallRatioFor } from '@/lib/mechanics/powertrain'

/*
 * Shared numbers for the "Why gears exist" gear-pair and comparison diagrams, from the simulator's bike.
 * Torque into the gearbox = (full-throttle engine torque − friction) at a pull-away 4,000 RPM × the primary
 * reduction, rounded to a whole N·m (≈ 25). Out of a pair = in × (driven teeth ÷ driving teeth), ignoring
 * the small losses in the gears; turns out = turns in × (driving ÷ driven).
 */

/** Engine speed used for every "same engine" comparison: a typical pull-away 4,000 RPM, throttle wide open. */
export const PULL_RPM = 4000
/** Net engine torque there (full-throttle curve − internal friction), N·m at the crankshaft. */
export const ENGINE_TORQUE = fullThrottleTorque(PULL_RPM) - frictionTorque(PULL_RPM)
/** Torque at the rear wheel, N·m, and the push it gives at the road, N (with the drivetrain's losses). */
export const wheelTorqueAt = (gear: number) => ENGINE_TORQUE * overallRatioFor(gear) * EFFICIENCY
export const pushAt = (gear: number) => wheelTorqueAt(gear) / WHEEL_RADIUS
/** Road speed at PULL_RPM in a gear, km/h. */
export const speedAt = (gear: number) => PULL_RPM / rpmAtSpeed(1, gear)

export const TURNS_IN = 30
export const TORQUE_IN = Math.round(ENGINE_TORQUE * PRIMARY_RATIO)

export interface Pair {
  gear: number
  name: string
  driving: number
  driven: number
  ratio: number
  torqueOut: number
  turnsOut: number
}

const pair = (gear: number, name: string): Pair => {
  const { main, counter } = GEARS[gear - 1]
  const ratio = counter / main
  return { gear, name, driving: main, driven: counter, ratio, torqueOut: Math.round(TORQUE_IN * ratio), turnsOut: Math.round(TURNS_IN / ratio) }
}

export const PAIRS: Pair[] = [pair(1, 'First gear'), pair(3, 'Third gear')]
export const ratioText = (r: number) => `${Number.isInteger(r) ? r : r.toFixed(1)} : 1`
