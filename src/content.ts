// Page data and launch settings. All visible text lives in src/locales/<lang>.json;
// the keys below decide which entries are shown and in what order.

import charybdisImg from './assets/PXL_20241023_153055325-edit-3-1536x768.webp'
import dilemmaImg from './assets/PXL_20260930_101952938-2-1536x521.webp'

export const BRAND = 'DigitErgo'
export const SITE_URL = 'https://digitergo.com'
export const SALES_EMAIL = 'sales@digitergo.com'

// false = the Buy, Request a quote and Send request buttons show "Coming soon" and do nothing.
export const SALES_OPEN = false

// Form service endpoint that receives JSON and forwards it to SALES_EMAIL
// (for example Formspree or a small serverless function). Set in .env as VITE_QUOTE_ENDPOINT.
export const QUOTE_ENDPOINT: string = import.meta.env.VITE_QUOTE_ENDPOINT ?? ''

export interface Keycap {
  id: string
  swatch: string // CSS colour for the swatch
  stripeLink: string // Stripe Payment Link; empty = Buy falls back to the quote form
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
    id: 'dilemma-max',
    key: 'dilemmaMax',
    name: 'Dilemma Max',
    priceExVat: 299,
    img: dilemmaImg,
    keycaps: [
      { id: 'a', swatch: '#1a1a1a', stripeLink: '' },
      { id: 'b', swatch: '#e8e6e1', stripeLink: '' },
    ],
  },
  {
    id: 'charybdis',
    key: 'charybdis',
    name: 'Charybdis',
    priceExVat: 399,
    img: charybdisImg,
    keycaps: [
      { id: 'a', swatch: '#1a1a1a', stripeLink: '' },
      { id: 'b', swatch: '#e8e6e1', stripeLink: '' },
    ],
  },
]

// Rows of the comparison table (compare.rows.<key>). Price is added from boards, so it stays in sync.
export const comparisonRows = [
  'bestFor',
  'keyShape',
  'keycaps',
  'trackball',
  'keys',
  'lighting',
  'connection',
  'tents',
] as const

export const trust = ['madeInEu', 'warranty', 'returns', 'payment', 'noSoftware'] as const

// Trackball modes section (trackball.items.<key>), shown above the benefits.
export const trackballModes = ['orbit', 'scrub', 'brush', 'pan', 'shortcuts', 'custom'] as const

export const benefits = ['mouse', 'split', 'tented', 'custom', 'noInstall'] as const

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

// Country codes for the quote form (countries.<code>). The request sends the English name.
export const countries = [
  'NL',
  'BE',
  'DE',
  'FR',
  'LU',
  'AT',
  'IE',
  'IT',
  'ES',
  'PT',
  'DK',
  'SE',
  'FI',
  'PL',
  'CZ',
  'otherEu',
  'GB',
  'CH',
  'NO',
  'US',
  'CA',
  'other',
] as const
