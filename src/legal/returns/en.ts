import type { LegalDoc } from '../types'

export default {
  title: 'Returns policy',
  description: 'How to return a {brand} keyboard, and how warranty repairs work.',
  updated: 'Last updated: 17 December 2026',
  blocks: [
    { h: '30-day returns' },
    {
      p: 'You can return a keyboard within 30 days of receiving it, without giving a reason. This goes beyond the 14-day withdrawal period that EU law gives consumers, and it applies to business orders too.',
    },

    { h: 'How to return' },
    {
      steps: [
        'Email {email} within 30 days of delivery with your order number. We reply with the return address and instructions.',
        'Pack the keyboard with everything that came with it (cable, tents, keycaps and any accessories), in its original packaging where possible.',
        'Send it with a tracked service. You pay the return shipping.',
      ],
    },

    { h: 'Condition' },
    {
      p: 'You can try the keyboard as you would in a shop. If it comes back damaged, modified, or with parts missing, we may deduct the loss in value from the refund.',
    },

    { h: 'Refunds' },
    {
      p: 'We refund the price you paid, including the original standard shipping cost, within 14 days of receiving the return, using the payment method you used for the order.',
    },

    { h: 'Exceptions' },
    {
      p: 'Keyboards built to your own specification, such as custom switches or other options you chose that are not part of our standard range, cannot be returned. We tell you before you order if this applies.',
    },

    { h: 'Defects and warranty' },
    {
      p: 'If something arrives damaged or wrong, email us within 5 working days of delivery with a photo. Defects found later are covered by our 3-year warranty on parts and repairs: email us, and we repair or replace the keyboard and cover the shipping. Wear and tear, damage from misuse and changes made without our agreement are not covered.',
    },
    {
      p: 'Full details are in our <a class="link" href="/terms/">terms and conditions</a>. Your statutory rights as a consumer are not affected.',
    },
  ],
} satisfies LegalDoc
