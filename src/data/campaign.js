/* Black Friday campaign page (black-friday.html). Edit this file to change the page.
   The page is the layout only: no discounts are set. To run an offer later, add the
   numbers here and the matching logic to the bag; the page never invents a price.
   - countdown: the day it counts to (YYYY-MM-DD, midnight SA time). It hides once that day starts.
   - looks: the hero tee and the lookbook sheets in the gallery (original or licensed art only). */
import { SEASON_DROP } from './seasonal.js'

export const CAMPAIGN = {
  name: 'Black Friday',
  bar: 'Black Friday at InterSacks · Original art on heavyweight tees · Order in minutes on WhatsApp',
  hook: 'Tired of tees that look like everyone else’s?',
  headline: ['Wear it.', 'Don’t blend in.'],
  lede: 'Pick a Classic Tee, choose original InterSacks artwork and place it front, back or on the sleeve. See it before it’s made, then send the order on WhatsApp.',
  fine: 'Made to order in South Africa · Nothing is charged on the website · Every order confirmed on WhatsApp',
  countdown: { label: `${SEASON_DROP.title} drops in`, date: SEASON_DROP.dropDate },
  hero: { colour: 'Black', front: 'design-051', back: 'design-054', sleeve: 'design-055' },
  gallery: ['by-his-wounds', 'urban-motion', 'pocket-kitten', 'street-moves', 'cute-pup-peek'],
  closing: ['Pick it.', 'Print it.', 'Wear it.']
}

/* Time left until midnight SA time at the start of the countdown day. */
export function timeLeft(now = new Date(), date = CAMPAIGN.countdown.date) {
  if (!date) return null
  const end = new Date(`${date}T00:00:00+02:00`).getTime()
  if (Number.isNaN(end)) return null
  const ms = end - now.getTime()
  if (ms <= 0) return null
  const s = Math.floor(ms / 1000)
  return { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 }
}
