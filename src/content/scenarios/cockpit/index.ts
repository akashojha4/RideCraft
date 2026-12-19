import { brakesDrill, clutchDrill, gearsDrill } from './drills'
import { fullWorldCockpitScenarios } from './fullWorld'
import { hazardScenarios } from './hazards'
import { progressiveCockpitScenarios } from './progressive'
import { roadConditionScenarios } from './roadConditions'
import { trafficScenarios } from './traffic'
import { uTurn } from './uTurn'
import { startAndMoveOff } from './startAndMoveOff'
import { stopWithoutStalling } from './stopWithoutStalling'
import type { CockpitScenario } from './types'

/** Every guided cockpit scenario and drill, in the order a learner would take them. */
export const cockpitScenarios: readonly CockpitScenario[] = [startAndMoveOff, stopWithoutStalling, clutchDrill, gearsDrill, brakesDrill, ...roadConditionScenarios, ...trafficScenarios, ...hazardScenarios, ...progressiveCockpitScenarios, ...fullWorldCockpitScenarios, uTurn]

export const getCockpitScenario = (id: string | null | undefined) => cockpitScenarios.find((s) => s.id === id)

export { withWorld } from './run'

/** The scenarios in the groups the cockpit lists them under. */
export const cockpitScenarioGroups: readonly { title: string; ids: readonly string[] }[] = [
  { title: 'First controls', ids: ['start-and-move-off', 'stop-without-stalling', 'clutch-drill', 'gears-drill', 'brakes-drill'] },
  { title: 'Slow riding and turning', ids: ['u-turn'] },
  { title: 'Stops you will need', ids: ['uphill-start', 'downhill', 'wet-road', 'gravel', 'emergency-braking', 'emergency-abs', 'speed-breaker', 'pothole', 'pothole-late', 'pothole-leaned-wet', 'wet-painted-line', 'wet-first-rain', 'emergency-in-bend', 'obstacle-no-escape'] },
  { title: 'Other traffic', ids: ['traffic-signal', 'moving-in-traffic', 'slow-traffic', 'heavy-traffic', 'sudden-obstacle', 'overtaking', 'highway', 'pedestrian-ahead', 'pedestrian-wet-behind', 'following-with-room', 'following-one-second-wet', 'overtake-gap', 'overtake-pressured', 'signal-amber-behind', 'signal-green-cross', 'tailgater'] },
  { title: 'Roadcraft', ids: ['hill-car-behind', 'night-riding', 'night-rain-horn', 'pillion'] },
]

/** How demanding each situation is. The cockpit's picker shows one level at a time, so a beginner isn't met by the whole list. */
export const cockpitLevels: readonly { id: string; title: string; description: string; ids: readonly string[] }[] = [
  { id: 'beginner', title: 'Beginner', description: 'The controls, one at a time, on a quiet road.', ids: ['start-and-move-off', 'stop-without-stalling', 'clutch-drill', 'gears-drill', 'brakes-drill'] },
  {
    id: 'intermediate',
    title: 'Intermediate',
    description: 'Hills, surfaces and everyday traffic.',
    ids: ['u-turn', 'uphill-start', 'downhill', 'speed-breaker', 'pothole', 'wet-road', 'gravel', 'emergency-braking', 'emergency-abs', 'traffic-signal', 'moving-in-traffic', 'slow-traffic', 'following-with-room', 'sudden-obstacle', 'overtaking', 'highway'],
  },
  {
    id: 'hard',
    title: 'Hard',
    description: 'Less time, less grip, or someone close behind.',
    ids: ['pothole-late', 'pothole-leaned-wet', 'wet-painted-line', 'wet-first-rain', 'emergency-in-bend', 'obstacle-no-escape', 'heavy-traffic', 'pedestrian-ahead', 'pedestrian-wet-behind', 'following-one-second-wet', 'overtake-gap', 'overtake-pressured', 'signal-amber-behind', 'signal-green-cross', 'tailgater', 'hill-car-behind', 'night-riding', 'night-rain-horn', 'pillion'],
  },
]

export const levelOfScenario = (id: string) => cockpitLevels.find((l) => l.ids.includes(id)) ?? cockpitLevels[0]

/** The situation after this one, from the easiest to the hardest. */
export function scenarioAfter(id: string) {
  const order = cockpitLevels.flatMap((l) => l.ids)
  const at = order.indexOf(id)
  return at < 0 ? undefined : getCockpitScenario(order[at + 1])
}
