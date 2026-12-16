<script setup lang="ts">
import { shipping } from '../content'

const points = [
  {
    title: 'Invoice and payment',
    text: 'Pay by card now and get a VAT invoice by email. Or request a quote and pay by card or bank transfer. Reverse charge for EU businesses with a valid VAT number.',
  },
  {
    title: 'Returns and warranty',
    text: `30-day return. 3-year warranty on parts and repairs. ${shipping.returns}`,
  },
  {
    title: 'Layouts',
    text: 'QWERTY, AZERTY, QWERTZ, Dvorak and Colemak. Can be fully customized.',
  },
  {
    title: 'Works with',
    text: 'Windows, macOS and Linux.',
  },
  {
    title: 'Adaptation period',
    text: 'About 2 weeks for the Dilemma Max, and about a month for the Charybdis.',
  },
  {
    title: 'Local-only customization',
    text: 'The computer sees a normal keyboard and mouse, with no drivers and no account. Keyboard customization can be done fully locally, and settings are saved on the keyboard itself.',
  },
]
</script>

<template>
  <section id="manager" class="bg-neutral py-14 text-neutral-content">
    <div class="wrap">
      <h2 class="h-section mb-8 max-w-[22ch]">Details</h2>
      <dl class="border-t border-neutral-content/30">
        <div
          v-for="p in points"
          :key="p.title"
          class="grid grid-cols-1 gap-1 border-b border-neutral-content/20 py-4 md:grid-cols-[220px_1fr] md:gap-6"
        >
          <dt class="font-semibold">{{ p.title }}</dt>
          <dd class="text-neutral-content/75">{{ p.text }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
