import { describe, expect, it } from 'vitest'
import { drivelineSpeed, initialPowertrain, stepPowertrain, type PowertrainInputs, type PowertrainState } from '@/lib/mechanics/powertrain'
import { derivePowertrain } from '@/lib/simulation/models/powertrain'
import { rideFeel } from './rideFeel'

const base: PowertrainInputs = { clutch: 0, throttle: 0, brake: 0, front: 0, rear: 0, gear: 1, grade: 0 }
const rolling = (kmh: number, gear: number): PowertrainState => {
  const speed = kmh / 3.6
  return { ...initialPowertrain({ speed, engine: drivelineSpeed(speed, gear), locked: true }), gear }
}
/** Run for `seconds` at 60 Hz with inputs from `at(t)`; returns every state and the largest surge felt. */
function ride(s0: PowertrainState, seconds: number, at: (t: number) => Partial<PowertrainInputs>) {
  let s = s0
  let peak = 0
  const states = [s]
  for (let t = 0; t < seconds; t += 1 / 60) {
    const i = { ...base, ...at(t) }
    s = stepPowertrain(s, i, 1 / 60)
    peak = Math.max(peak, Math.abs(rideFeel(s, i, derivePowertrain(s, i)).surge))
    states.push(s)
  }
  return { s, peak, states }
}

describe('rideFeel', () => {
  it('labours at low revs under load, but not with the throttle closed', () => {
    const s = rolling(20, 4) // ~2,000 RPM in fourth
    const loaded = { ...base, gear: 4, throttle: 0.5 }
    const coasting = { ...base, gear: 4, throttle: 0 }
    expect(rideFeel(s, loaded, derivePowertrain(s, loaded)).lug).toBeGreaterThan(0.3)
    expect(rideFeel(s, coasting, derivePowertrain(s, coasting)).lug).toBe(0)
    const fine = rolling(40, 3) // ~5,000 RPM
    const i = { ...base, gear: 3, throttle: 0.5 }
    expect(rideFeel(fine, i, derivePowertrain(fine, i)).lug).toBe(0)
  })

  it('feels a sudden change in drive, not a gradual one', () => {
    // Cruising in third: the throttle snapped wide open, or rolled on over two seconds.
    const settled = ride(rolling(40, 3), 3, () => ({ gear: 3, throttle: 0.2 })).s
    const sudden = ride(settled, 2, () => ({ gear: 3, throttle: 1 }))
    const gradual = ride(settled, 2, (t) => ({ gear: 3, throttle: 0.2 + 0.8 * Math.min(1, t / 2) }))
    expect(sudden.peak).toBeGreaterThan(3 * gradual.peak)
  })

  it('a snapped clutch at high revs is a strong jolt', () => {
    const start = { ...initialPowertrain({ engine: (4000 * Math.PI) / 30 }), gear: 1 }
    expect(ride(start, 1, (t) => ({ clutch: Math.max(0, 1 - t / 0.1), throttle: 0.3 })).peak).toBeGreaterThan(4)
  })
})

describe('changing gear with the clutch engaged (clutchless)', () => {
  it('road speed does not jump when the gear changes', () => {
    const { states } = ride(rolling(36, 2), 0.5, (t) => ({ gear: t < 0.2 ? 2 : 3 }))
    for (let k = 1; k < states.length; k++) expect(Math.abs(states[k].speed - states[k - 1].speed)).toBeLessThan(0.2)
  })

  it('no gear drives for a moment while the dogs move across, then the new gear picks up', () => {
    const before = rolling(36, 2)
    const during = stepPowertrain(before, { ...base, gear: 3 }, 1 / 60)
    expect(during.shiftFree).toBeGreaterThan(0)
    expect(during.locked).toBe(false)
    const after = ride(during, 2, () => ({ gear: 3, throttle: 0.2 })).s
    expect(after.locked).toBe(true)
    expect(after.running).toBe(true)
  })

  it('an upshift with the throttle rolled off is gentler than a downshift at mismatched revs', () => {
    const up = ride(rolling(40, 2), 1.5, (t) => ({ gear: t < 0.3 ? 2 : 3 }))
    const down = ride(rolling(40, 3), 1.5, (t) => ({ gear: t < 0.3 ? 3 : 2 }))
    expect(down.peak).toBeGreaterThan(up.peak)
  })

  it('pulling the clutch in first makes no free moment (an ordinary shift)', () => {
    const s = stepPowertrain(rolling(36, 2), { ...base, gear: 3, clutch: 1 }, 1 / 60)
    expect(s.shiftFree ?? 0).toBe(0)
  })
})
