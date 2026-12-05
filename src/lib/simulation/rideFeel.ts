import type { PowertrainInputs, PowertrainState } from '@/lib/mechanics/powertrain'
import type { PowertrainDerived } from '@/lib/simulation/models/powertrain'

/*
 * What the rider feels through the seat, from the powertrain state, for the cockpit view:
 *
 *  surge — a sudden change in acceleration (m/s²): the real acceleration minus the lagging value the
 *          suspension has pitched to. A smooth change builds up slower than the suspension follows,
 *          so it stays near zero; a snapped clutch or a badly matched shift spikes it. Positive pushes
 *          the rider back (the view pitches up), negative throws them forward.
 *  lug   — how hard the engine is labouring, 0–1: in gear with the clutch gripping, below LUG_RPM and
 *          under load (throttle open, or climbing). Low revs alone are fine — an engine idling along
 *          with the throttle closed doesn't labour; it is low revs plus load that makes it shudder.
 */

/** Below this a small single labours under load. */
export const LUG_RPM = 2500
const SURGE_MAX = 6

export interface RideFeel {
  surge: number
  lug: number
}

export function rideFeel(s: PowertrainState, i: PowertrainInputs, d: PowertrainDerived): RideFeel {
  const surge = Math.max(-SURGE_MAX, Math.min(SURGE_MAX, s.acceleration - s.loadAccel))
  const load = Math.min(1, i.throttle + Math.max(0, i.grade) * 4)
  const lugging = s.running && i.gear > 0 && s.locked && d.engineRpm < LUG_RPM && load > 0.12
  const lug = lugging ? Math.min(1, ((LUG_RPM - d.engineRpm) / 1000) * (0.5 + load)) : 0
  return { surge: Math.abs(surge) < 0.05 ? 0 : surge, lug }
}
