export const TOPICS = ['Lessons', 'Cockpit and simulators', 'Something is broken', 'An idea', 'Something else'] as const

export interface Feedback {
  rating: number
  topic: string
  message: string
  email: string
  /** The page the visitor came from. */
  page: string
  /** Left empty by people; filled in by bots. Formspree discards submissions that have it. */
  trap: string
}

/** The fields to deliver; blank optional ones are left out. */
export function feedbackFields(f: Feedback): Record<string, string> {
  const fields: Record<string, string> = { rating: `${f.rating} of 5` }
  if (f.topic) fields.topic = f.topic
  if (f.message.trim()) fields.message = f.message.trim()
  if (f.email.trim()) fields.email = f.email.trim()
  if (f.page) fields.page = f.page
  if (f.trap) fields._gotcha = f.trap
  return fields
}

/** Deliver the feedback. Resolves true only when the service says it accepted it. */
export async function sendFeedback(formId: string, f: Feedback, post: typeof fetch = fetch): Promise<boolean> {
  if (!formId) return false
  try {
    const res = await post(`https://formspree.io/f/${formId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(feedbackFields(f)),
      signal: AbortSignal.timeout(15_000),
    })
    return res.ok
  } catch {
    return false
  }
}
