import { describe, expect, it, vi } from 'vitest'
import { feedbackFields, sendFeedback, type Feedback } from './send'

const base: Feedback = { rating: 4, topic: '', message: '  ', email: '', page: '', trap: '' }

describe('feedback', () => {
  it('leaves out what the visitor left blank', () => {
    expect(feedbackFields(base)).toEqual({ rating: '4 of 5' })
    expect(feedbackFields({ ...base, message: ' Clear! ', page: '/learn' })).toEqual({ rating: '4 of 5', message: 'Clear!', page: '/learn' })
  })

  it('reports success only when the service accepts it', async () => {
    const ok = vi.fn(async () => new Response('{}', { status: 200 }))
    expect(await sendFeedback('abc', base, ok)).toBe(true)
    expect(ok).toHaveBeenCalledWith('https://formspree.io/f/abc', expect.objectContaining({ method: 'POST' }))
    expect(await sendFeedback('abc', base, async () => new Response('{}', { status: 422 }))).toBe(false)
    expect(await sendFeedback('abc', base, async () => Promise.reject(new Error('offline')))).toBe(false)
  })

  it('sends nothing without a form id', async () => {
    const post = vi.fn(async () => new Response('{}'))
    expect(await sendFeedback('', base, post)).toBe(false)
    expect(post).not.toHaveBeenCalled()
  })
})
