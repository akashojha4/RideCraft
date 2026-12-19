/**
 * The Formspree form that feedback is delivered to: the last part of https://formspree.io/f/<id>.
 * The id is public by design (it is sent by every visitor's browser), so it can live here.
 * While it is empty, production hides the feedback links and the form can't be sent.
 */
export const FORMSPREE_FORM_ID: string = 'mpprjnbn'

export const feedbackReady = FORMSPREE_FORM_ID !== ''
/** Shown while developing even before the form id is set, so the page can be reviewed. */
export const feedbackVisible = feedbackReady || import.meta.env.DEV
