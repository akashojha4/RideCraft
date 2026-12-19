import { CircleAlert, CircleCheck, Star } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Callout } from '@/components/ui/Callout'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FORMSPREE_FORM_ID, feedbackReady } from '@/config/feedback'
import { cn } from '@/lib/cn'
import { TOPICS, sendFeedback } from '@/lib/feedback/send'

const RATINGS = ['Poor', 'Not great', 'Okay', 'Good', 'Excellent']
const FIELD = 'w-full rounded-xl border border-line-strong bg-surface px-4 py-3 text-base text-ink placeholder:text-ink-subtle'

/** Private feedback to the people who run RideCraft: a rating, and as much or as little as the visitor wants to add. */
export default function FeedbackPage() {
  const from: unknown = useLocation().state?.from
  const page = typeof from === 'string' ? from : ''
  const [rating, setRating] = useState(0)
  const [topic, setTopic] = useState('')
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const [trap, setTrap] = useState('')
  const [status, setStatus] = useState<'editing' | 'sending' | 'sent' | 'failed'>('editing')
  const thanks = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (status === 'sent') thanks.current?.focus()
  }, [status])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setStatus((await sendFeedback(FORMSPREE_FORM_ID, { rating, topic, message, email, page, trap })) ? 'sent' : 'failed')
  }

  if (status === 'sent')
    return (
      <Container className="max-w-2xl py-20 sm:py-28">
        <CircleCheck className="size-10 text-ok-400" aria-hidden />
        <h1 ref={thanks} tabIndex={-1} className="mt-5 text-3xl font-semibold text-ink outline-none sm:text-4xl">
          Thank you. Your feedback was sent.
        </h1>
        <p className="mt-3 text-lg text-ink-muted">It helps decide what to improve next.</p>
        <Link to={page || '/learn'} className="mt-8 inline-flex h-12 items-center rounded-xl bg-ignition-500 px-6 font-medium text-bg hover:bg-ignition-400">
          {page ? 'Back to where you were' : 'Back to learning'}
        </Link>
      </Container>
    )

  return (
    <Container className="max-w-2xl py-10 sm:py-14">
      <SectionHeading as="h1" title="How is RideCraft working for you?" description="Tell us what helped, what confused you, or what’s missing. Only the RideCraft team sees it." />
      {!feedbackReady && (
        <Callout tone="info" title="Not connected yet" className="mt-6">
          Add the Formspree form ID in src/config/feedback.ts. Until then nothing can be sent, and this page is not linked on the live site.
        </Callout>
      )}
      <form onSubmit={submit} className="mt-10 space-y-8">
        <fieldset>
          <legend className="font-medium text-ink">Your rating</legend>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="-ml-2 flex">
              {RATINGS.map((label, i) => (
                <label key={label} className="cursor-pointer rounded-lg p-2 has-focus-visible:outline-2 has-focus-visible:outline-ignition-400">
                  <input type="radio" name="rating" required value={i + 1} checked={rating === i + 1} onChange={() => setRating(i + 1)} className="sr-only" />
                  <span className="sr-only">
                    {i + 1} of 5, {label}
                  </span>
                  <Star className={cn('size-8 transition-colors', i < rating ? 'fill-ignition-500 text-ignition-500' : 'text-line-strong hover:text-ignition-400')} aria-hidden />
                </label>
              ))}
            </div>
            <span className="text-sm text-ink-muted" aria-hidden>
              {RATINGS[rating - 1] ?? 'Choose 1 to 5 stars'}
            </span>
          </div>
        </fieldset>

        <div>
          <label htmlFor="feedback-topic" className="font-medium text-ink">
            What is it about? <span className="font-normal text-ink-subtle">Optional</span>
          </label>
          <select id="feedback-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={cn(FIELD, 'mt-2')}>
            <option value="">RideCraft in general</option>
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="feedback-message" className="font-medium text-ink">
            Your feedback <span className="font-normal text-ink-subtle">Optional</span>
          </label>
          <textarea id="feedback-message" rows={5} maxLength={3000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What helped? What was confusing?" className={cn(FIELD, 'mt-2 resize-y')} />
        </div>

        <div>
          <label htmlFor="feedback-email" className="font-medium text-ink">
            Email <span className="font-normal text-ink-subtle">Optional, only if you’d like a reply</span>
          </label>
          <input id="feedback-email" type="email" autoComplete="email" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} className={cn(FIELD, 'mt-2')} />
        </div>

        {/* For bots only: hidden from people, the keyboard and screen readers. */}
        <input type="text" name="_gotcha" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

        {status === 'failed' && (
          <p role="alert" className="flex gap-2 rounded-xl border border-caution-500/40 bg-caution-950/30 p-4 text-sm text-ink">
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-caution-400" aria-hidden />
            Your feedback wasn’t sent. Check your connection and try again. What you wrote is still here.
          </p>
        )}

        <div className="space-y-4">
          <Button type="submit" size="lg" disabled={!feedbackReady || status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send feedback'}
          </Button>
          <p className="text-sm text-ink-subtle">
            Sent through Formspree, a form service. {page && <>We include the page you came from ({page}). </>}Please don’t include private details.
          </p>
        </div>
      </form>
    </Container>
  )
}
