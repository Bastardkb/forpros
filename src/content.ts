// All page data and launch settings live here.
// Anything marked TODO(launch) must be filled or confirmed before the site goes live.

import charybdisImg from './assets/PXL_20241023_153055325-edit-3-1536x768.webp'
import dilemmaImg from './assets/PXL_20260930_101952938-2-1536x521.webp'

export const SITE_URL = 'https://ergodigit.com'
export const SALES_EMAIL = 'sales@ergodigit.com'

// Form service endpoint that receives JSON and forwards it to SALES_EMAIL
// (for example Formspree or a small serverless function). Set in .env as VITE_QUOTE_ENDPOINT.
export const QUOTE_ENDPOINT: string = import.meta.env.VITE_QUOTE_ENDPOINT ?? ''

export interface Keycap {
  id: string
  name: string
  swatch: string // CSS colour for the swatch
  stripeLink: string // Stripe Payment Link; empty = Buy falls back to the quote form
}

export interface Board {
  id: 'dilemma-max' | 'charybdis'
  name: string
  forWho: string
  description: string
  priceExVat: number
  spec: string[]
  img: string
  alt: string
  keycaps: Keycap[]
}

export const boards: Board[] = [
  {
    id: 'dilemma-max',
    name: 'Dilemma Max',
    forWho: 'Your first split keyboard.',
    description:
      'Low, flat keys that feel close to a laptop, so the switch is easy. A trackball sits right next to your index and middle fingers.',
    priceExVat: 278, // TODO(launch): confirm against bastardkb.com
    spec: ['Wired USB-C', '56 keys', 'tents included', 'per-key RGB'], // TODO(launch): confirm key count, add size
    img: dilemmaImg,
    alt: 'Dilemma Max split keyboard with a red trackball on the right half',
    keycaps: [
      // TODO(launch): real keycap names, swatch colours and Stripe Payment Links
      { id: 'a', name: 'Keycap option A', swatch: '#1a1a1a', stripeLink: '' },
      { id: 'b', name: 'Keycap option B', swatch: '#e8e6e1', stripeLink: '' },
    ],
  },
  {
    id: 'charybdis',
    name: 'Charybdis',
    forWho: 'The full ergonomic setup.',
    description:
      'Keys set in a curved bowl that follows the length of your fingers, with a trackball under your right thumb. The most comfortable board we make.',
    priceExVat: 395, // TODO(launch): confirm against bastardkb.com
    spec: ['Wired USB-C', '56 keys', 'tents included', 'no RGB'], // TODO(launch): confirm key count, add size
    img: charybdisImg,
    alt: 'Charybdis split keyboard with a red trackball on the right half',
    keycaps: [
      // TODO(launch): real keycap names, swatch colours and Stripe Payment Links
      { id: 'a', name: 'Keycap option A', swatch: '#1a1a1a', stripeLink: '' },
      { id: 'b', name: 'Keycap option B', swatch: '#e8e6e1', stripeLink: '' },
    ],
  },
]

// Rows of the comparison table. Price is added from boards, so it stays in sync.
// TODO(launch): confirm key counts.
export const comparison: {
  label: string
  values: Record<Board['id'], string>
}[] = [
  {
    label: 'Best for',
    values: {
      'dilemma-max': 'Your first split keyboard',
      charybdis: 'The full ergonomic setup',
    },
  },
  {
    label: 'Key shape',
    values: {
      'dilemma-max': 'Low and flat, close to a laptop',
      charybdis: 'Curved bowl that follows your fingers',
    },
  },
  {
    label: 'Keycaps',
    values: {
      'dilemma-max': 'Flat with legends, or curved blank',
      charybdis: 'Curved with legends, or curved blank',
    },
  },
  {
    label: 'Trackball',
    values: {
      'dilemma-max': 'Next to your index and middle fingers',
      charybdis: 'Under your right thumb',
    },
  },
  { label: 'Keys', values: { 'dilemma-max': '56', charybdis: '56' } },
  {
    label: 'Lighting',
    values: { 'dilemma-max': 'Per-key RGB', charybdis: 'No RGB' },
  },
  {
    label: 'Connection',
    values: { 'dilemma-max': 'Wired USB-C', charybdis: 'Wired USB-C' },
  },
  {
    label: 'Tents',
    values: { 'dilemma-max': 'Included', charybdis: 'Included' },
  },
]

export const trust = [
  'Made in the EU',
  '3-year warranty',
  '30-day return',
  'Company invoice, card or bank transfer',
]

// TODO(launch): state shipping cost.
export const shipping = {
  cost: 'Shipping is calculated at checkout.',
  returns: 'You pay the return shipping.',
}

export interface Review {
  quote: string
  name: string
  role: string
}

// TODO(launch): replace the placeholders with three real customer quotes, with permission.
// The section stays hidden while this list is empty.
export const reviews: Review[] = [
  {
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    name: 'Lorem Ipsum',
    role: 'Dolor sit amet',
  },
  {
    quote:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    name: 'Dolor Sit',
    role: 'Consectetur adipiscing',
  },
  {
    quote:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    name: 'Amet Consectetur',
    role: 'Sed do eiusmod',
  },
]

export const company = {
  // TODO(launch): confirm legal name, add street address and VAT number.
  legalName: 'Quentin Lebastard / Ergodigit',
  address: 'Dordrecht, The Netherlands',
  kvk: '78642329',
  vat: '',
}

// TODO(launch): create these pages.
export const legalLinks = [
  { label: 'Terms', href: '/terms' },
  { label: 'Privacy policy', href: '/privacy' },
  { label: 'Returns policy', href: '/returns' },
]

export const faq = [
  {
    q: 'How does my company pay?',
    a: 'Buy one keyboard by card and get a VAT invoice by email right away. For several keyboards, request a quote: we send it within 2 days with a payment link, and you pay by card or bank transfer.',
  },
  {
    q: 'Are prices with or without VAT?',
    a: 'Prices are shown without VAT. This page is for businesses only.',
  },
  { q: 'How much is shipping?', a: shipping.cost },
  {
    q: 'Can I return it? Who pays return shipping?',
    a: `Yes, within 30 days. ${shipping.returns}`,
  },
  {
    q: 'What does the warranty cover?',
    a: 'Three years on parts and repairs. Write to us and we fix or replace it.',
  },
  {
    q: 'How long does it take to get used to?',
    a: 'Most people type at full speed again after a week or two. If it does not work for you, you have 30 days to return it.',
  },
  {
    q: 'Does it work on a locked-down company laptop?',
    a: 'Yes. The computer sees a normal keyboard and mouse, with no driver or software to install. You change settings in a web page and they are saved on the keyboard itself.',
  },
  {
    q: 'Is it wireless?',
    // TODO(launch): confirm the honest answer.
    a: 'No. Both keyboards connect with a USB-C cable. There is nothing to charge and no lag, and the cable keeps it working on laptops where Bluetooth is turned off.',
  },
  {
    q: 'Do you offer volume orders?',
    a: 'Yes. Request a quote with the number of keyboards and any custom options, and we reply within 2 days.',
  },
]

export const countries = [
  'Netherlands',
  'Belgium',
  'Germany',
  'France',
  'Luxembourg',
  'Austria',
  'Ireland',
  'Italy',
  'Spain',
  'Portugal',
  'Denmark',
  'Sweden',
  'Finland',
  'Poland',
  'Czechia',
  'Other EU country',
  'United Kingdom',
  'Switzerland',
  'Norway',
  'United States',
  'Canada',
  'Other',
]

const eur = new Intl.NumberFormat('en-IE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

export const formatPrice = (n: number) => eur.format(n)
