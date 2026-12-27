// Page data and launch settings. All visible text lives in src/locales/<lang>.json;
// the keys below decide which entries are shown and in what order.

import charybdisImg from './assets/PXL_20241023_153055325-edit-3-1536x768.webp'
import dilemmaImg from './assets/PXL_20260930_101952938-2-1536x521.webp'

export const BRAND = 'DigitErgo'
export const SITE_URL = 'https://digitergo.com'
export const SALES_EMAIL = 'sales@digitergo.com'

// false = the Buy and Request a quote buttons show "Coming soon" and do nothing.
export const SALES_OPEN = true

export interface Keycap {
  id: string
  swatch: string // CSS colour for the swatch
  stripeLink: string // Stripe Payment Link; empty = Buy links to the quote section
}

export interface Board {
  id: 'dilemma-max' | 'charybdis'
  key: 'dilemmaMax' | 'charybdis' // text under boards.<key> in the locale files
  name: string // product name, the same in every language
  priceExVat: number
  img: string
  keycaps: Keycap[]
}

export const boards: Board[] = [
  {
    id: 'charybdis',
    key: 'charybdis',
    name: 'Charybdis',
    priceExVat: 449,
    img: charybdisImg,
    keycaps: [
      { id: 'a', swatch: '#1a1a1a', stripeLink: 'https://buy.stripe.com/7sY8wI4qJ8srert2blg3601' },
      { id: 'b', swatch: '#e8e6e1', stripeLink: 'https://buy.stripe.com/7sY8wI4qJ8srert2blg3601' },
    ],
  },
  {
    id: 'dilemma-max',
    key: 'dilemmaMax',
    name: 'Dilemma',
    priceExVat: 299,
    img: dilemmaImg,
    keycaps: [
      { id: 'a', swatch: '#1a1a1a', stripeLink: 'https://buy.stripe.com/6oUeV67CVcIH6Z1aHRg3602' },
      { id: 'b', swatch: '#e8e6e1', stripeLink: 'https://buy.stripe.com/6oUeV67CVcIH6Z1aHRg3602' },
    ],
  },
]

// Rows of the comparison table (compare.rows.<key>). Price is added from boards, so it stays in sync.
export const comparisonRows = [
  'bestFor',
  'keyShape',
  'keycaps',
  'trackball',
  'adaptation',
  'keys',
  'lighting',
  'connection',
  'tents',
] as const

export const trust = ['madeInEu', 'warranty', 'returns', 'payment', 'noSoftware'] as const

// Trackball modes section (trackball.items.<key>), shown above the benefits.
export const trackballModes = ['orbit', 'scrub', 'brush', 'pan', 'shortcuts', 'custom'] as const

// Benefits section: each photo sits next to the points it shows (benefits.items.<key>).
export const benefitRows = [
  { img: 'mouse', items: ['mouse'] },
  { img: 'wrists', items: ['split', 'tented'] },
  { img: 'argos', items: ['custom', 'noInstall'] },
] as const

export const details = ['invoice', 'returns', 'layouts', 'os', 'adaptation', 'local'] as const

// WiserReview carousel shown in the reviews section.
export const WISER_REVIEW_ID = '6b228361b6fc33dd87d75227'

export const company = {
  legalName: 'Quentin Lebastard / DigitErgo',
  operator: 'Quentin Lebastard',
  kvk: '78642329',
  vat: '',
}

export const legalLinks = [
  { key: 'terms', href: '/terms/' },
  { key: 'privacy', href: '/privacy/' },
  { key: 'returns', href: '/returns/' },
] as const

export const faq = [
  'payment',
  'vat',
  'shipping',
  'returns',
  'warranty',
  'adaptation',
  'lockedDown',
  'wireless',
  'volume',
] as const
