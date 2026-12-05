import { DualTach } from '@/components/simulators/clutch/DualTach'
import { StripChart } from '@/components/simulators/clutch/StripChart'
import type { Sample } from '@/hooks/usePowertrainSim'
import { cn } from '@/lib/cn'

/*
 * Engine against wheel side, live in the cockpit. The engine side of the clutch turns at
 * engine RPM; the wheel side turns at the speed the road and the selected gear set. Pull the
 * clutch in and the two drift apart; let it out and the plates drag them together (the amber
 * slip) until they lock and turn as one. The same pieces as the clutch and gear simulators.
 */

export interface ClutchLinkPanelProps {
  engineRpm: number
  wheelRpm: number
  gear: number
  link: Sample['link']
  history: Sample[]
  now: number
  className?: string
}

const ordinal = ['1st', '2nd', '3rd', '4th', '5th']
const STATE: Record<Sample['link'], { label: string; tone: string }> = {
  off: { label: 'Engine off', tone: 'text-ink-subtle' },
  neutral: { label: 'Neutral', tone: 'text-ok-400' },
  in: { label: 'Clutch in', tone: 'text-ink' },
  slipping: { label: 'Slipping', tone: 'text-caution-400' },
  locked: { label: 'Locked', tone: 'text-coolant-300' },
}

function explain(link: Sample['link'], gear: number, gap: number) {
  const g = ordinal[gear - 1]
  switch (link) {
    case 'off':
      return 'Start the engine, and the engine line comes alive.'
    case 'neutral':
      return 'The gearbox connects nothing to the wheel, so there’s no wheel side to match. The engine just idles or revs freely.'
    case 'in':
      return `The plates are apart, so the engine and the wheel side turn at their own speeds. The wheel side is what ${g} gear needs at this road speed.`
    case 'slipping':
      return `The plates are touching and dragging the two speeds together — ${gap.toLocaleString('en')} RPM apart. Let the clutch out smoothly and they meet without a jerk.`
    case 'locked':
      return `The plates grip, so the engine and the wheel turn as one. The two lines run together in ${g} gear.`
  }
}

export function ClutchLinkPanel({ engineRpm, wheelRpm, gear, link, history, now, className }: ClutchLinkPanelProps) {
  const connected = link !== 'off' && link !== 'neutral'
  const gap = connected ? Math.round(Math.abs(engineRpm - wheelRpm) / 10) * 10 : 0
  return (
    <section aria-labelledby="clutch-link-title" data-clutch-link={link} className={cn('rounded-2xl border border-line bg-surface p-4', className)}>
      <div className="grid gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center">
        <StripChart samples={history} now={now} window={8} />
        <div className="space-y-3">
          <h2 id="clutch-link-title" className="text-base font-semibold text-ink">
            Engine and wheel, through the clutch
          </h2>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="mx-auto w-full max-w-[13rem]">
              <DualTach engineRpm={engineRpm} wheelRpm={connected ? wheelRpm : 0} slipping={link === 'slipping'} />
            </div>
            <dl className="space-y-2 text-center">
              {[
                ['Engine', Math.round(engineRpm / 10) * 10, 'text-coolant-300'],
                ['Wheel side', connected ? Math.round(wheelRpm / 10) * 10 : null, 'text-ink-muted'],
                ['Gap', connected ? gap : null, link === 'slipping' ? 'text-caution-400' : 'text-ink-muted'],
              ].map(([k, v, tone]) => (
                <div key={k as string} className="rounded-xl border border-line bg-bg/60 px-3 py-1.5">
                  <dt className="text-[11px] tracking-wide text-ink-subtle uppercase">{k}</dt>
                  <dd className={cn('tabular font-mono text-base', tone as string)} data-clutch-readout={(k as string).toLowerCase().replace(' ', '-')}>
                    {v === null ? '—' : (v as number).toLocaleString('en')}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="text-sm">
            <span className={cn('font-semibold', STATE[link].tone)} data-clutch-state>
              {STATE[link].label}
            </span>
            <span className="text-ink-muted"> · {explain(link, gear, gap)}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
