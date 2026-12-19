import { MessageSquare } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { feedbackVisible } from '@/config/feedback'
import { footerNav } from '@/config/navigation'
import { Logo } from './Logo'

export function Footer() {
  const { pathname, search } = useLocation()
  return (
    <footer className="mt-24 border-t border-line bg-surface-sunken">
      {feedbackVisible && pathname !== '/feedback' && (
        <section aria-labelledby="footer-feedback" className="border-b border-line">
          <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="footer-feedback" className="font-display text-lg font-semibold text-ink">
                Was this page helpful?
              </h2>
              <p className="mt-1 text-sm text-ink-muted">Tell us what worked and what didn’t. It takes a minute.</p>
            </div>
            <Link
              to="/feedback"
              state={{ from: `${pathname}${search}` }}
              className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-xl border border-line-strong px-5 text-sm font-medium text-ink transition-colors hover:border-ignition-500/70 hover:text-ignition-300 sm:self-auto"
            >
              <MessageSquare className="size-4 text-ignition-400" aria-hidden /> Give feedback
            </Link>
          </Container>
        </section>
      )}
      <Container className="flex flex-col gap-10 py-12 md:flex-row md:justify-between">
        <div className="max-w-sm space-y-3">
          <Logo />
          <p className="text-sm text-ink-muted">Learn how a geared motorcycle works, and how to ride one.</p>
          <p className="text-xs leading-relaxed text-ink-muted">
            RideCraft is a learning aid. It does not replace professional rider training or a licensed instructor. Always wear a helmet and protective gear, and
            follow your local licence rules.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-8 sm:gap-x-20">
          {footerNav.map((group) => (
            <div key={group.title}>
              <h2 className="font-display text-sm font-semibold text-ink">{group.title}</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {group.items.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="inline-block py-0.5 text-ink-muted transition-colors hover:text-ink">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>
    </footer>
  )
}
