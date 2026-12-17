import type { LegalDoc } from '../types'

export default {
  title: 'Privacy policy',
  description: 'How {brand} handles your personal data.',
  updated: 'Last updated: 17 December 2026',
  blocks: [
    { h: 'Who we are' },
    {
      p: '{brand} is operated by {operator}, sole trader, Oudelandstraat 60, 3312 JS Dordrecht, the Netherlands, registered with the Netherlands Chamber of Commerce (KvK) under number {kvk}. We are the controller of the personal data described below. For any privacy question or request, email {email}.',
    },

    { h: 'What we collect and why' },
    {
      p: '<strong>Quote requests.</strong> When you send the quote form we receive your name, email address, company, phone number, country, the keyboard and quantity you are interested in, your notes and the language you used on the site. We use this to answer your request and prepare an offer. The form is delivered to our inbox through a form service that processes it on our behalf.',
    },
    {
      p: '<strong>Orders.</strong> When you order we use your name, email address, billing and delivery address, company and VAT details (if any) and order details to deliver the order, send the invoice and handle returns and warranty claims. Payments are processed by our payment provider, Stripe. We do not see or store your full card details.',
    },
    {
      p: '<strong>Emails.</strong> When you email us we keep the correspondence to answer you and to keep a record of what was agreed.',
    },
    {
      p: 'We process this data because it is needed to answer your request or to perform the agreement with you, and, for invoices and order records, because the law requires us to keep them.',
    },

    { h: 'Cookies and tracking' },
    {
      p: 'We do not use analytics or advertising cookies. The site stores your language choice, and whether you closed the cookie notice, in your browser’s local storage so they are remembered on your next visit. This never leaves your device.',
    },
    {
      p: 'The reviews section on the home page loads a widget from WiserReview. Loading it sends your IP address and browser details to WiserReview, which may set its own cookies and handles this data under its own privacy policy. The site is hosted on GitHub Pages, which may log your IP address for security and operation of the service.',
    },

    { h: 'Who we share it with' },
    {
      p: 'We share personal data only with the parties that need it to deliver our service: our payment provider, our form and email providers, and the carrier that ships your order (name, address and phone number). We do not sell your data or use it for advertising. Some of these providers are based outside the European Economic Area; where that is the case, transfers are covered by the safeguards the GDPR requires, such as the EU standard contractual clauses.',
    },

    { h: 'How long we keep it' },
    {
      p: 'Quote requests and emails that do not lead to an order are deleted within two years. Invoices and order records are kept for seven years, as Dutch tax law requires.',
    },

    { h: 'Your rights' },
    {
      p: 'You can ask us to access, correct or delete your personal data, to restrict or object to its processing, or to send it to you in a portable format. Email {email} and we will reply within one month. If you are unhappy with how we handle your data, you can complain to the Dutch Data Protection Authority (Autoriteit Persoonsgegevens) or to the authority in your own country.',
    },

    { h: 'Changes' },
    { p: 'We may update this policy. The date at the top shows when it last changed.' },
  ],
} satisfies LegalDoc
