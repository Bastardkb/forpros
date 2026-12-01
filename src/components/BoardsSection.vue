<script setup lang="ts">
import dilemmaTrackball from '../assets/PXL_20241023_153055325-edit-3-1536x768.webp'
import charybdis from '../assets/PXL_20260930_101952938-2-1536x521.webp'

const boards = [
  {
    name: 'Dilemma Trackball',
    src: dilemmaTrackball,
    alt: 'Dilemma Trackball split keyboard with a red trackball',
  },
  {
    name: 'Charybdis',
    src: charybdis,
    alt: 'Charybdis split keyboard with a red trackball',
  },
]

const rows = [
  { label: 'Keys', dilemma: '36', charybdis: '56, full size' },
  { label: 'Best for', dilemma: 'Small desks and travel', charybdis: 'Everyday office use' },
  {
    label: 'Good first split keyboard?',
    dilemma: 'Better after some practice',
    charybdis: 'Yes',
  },
  { label: 'Key height', dilemma: 'Low-profile', charybdis: 'Standard height' },
  {
    label: 'Keymaps',
    dilemma: 'QWERTY, AZERTY, QWERTZ, Dvorak, Colemak, etc.',
    charybdis: 'QWERTY, AZERTY, QWERTZ, Dvorak, Colemak, etc.',
  },
  { label: 'Connection', dilemma: 'USB-C', charybdis: 'USB-C' },
  { label: 'Tenting up to 30 degrees', dilemma: 'Included', charybdis: 'Included' },
  { label: 'Palm rests', dilemma: 'Included', charybdis: 'Included' },
  { label: 'Warranty', dilemma: '3 years', charybdis: '3 years' },
]
</script>

<template>
  <section id="boards" class="py-[52px]">
    <div class="mx-auto max-w-[960px] px-5">
      <h2 class="mb-3.5 text-[clamp(26px,5vw,38px)] leading-[1.08] font-black tracking-[-0.025em]">
        Which one is for me?
      </h2>
      <p class="mb-3.5 max-w-[62ch] text-base-content/60">
        New to split keyboards? Start with the Charybdis. Want something compact for a small desk or
        travel? Pick the Dilemma Trackball. Prices exclude VAT, one board per person, assembled and
        ready to type on.
      </p>
      <div
        class="mt-[22px] border-t-2 border-base-content"
        role="table"
        aria-label="Keyboard comparison"
      >
        <div class="border-b-2 border-base-content" role="row">
          <div class="grid grid-cols-[minmax(84px,0.7fr)_1fr_1fr] gap-x-3.5 py-3.5" role="row">
            <div role="columnheader"></div>
            <div v-for="board in boards" :key="board.name" role="columnheader">
              <img
                class="mb-3 block aspect-square w-full bg-white object-cover object-[78%_center]"
                :src="board.src"
                :alt="board.alt"
              />
            </div>
          </div>
        </div>
        <div v-for="row in rows" :key="row.label" class="border-b border-base-300" role="row">
          <div class="grid grid-cols-[minmax(84px,0.7fr)_1fr_1fr] gap-x-3.5 py-3.5" role="row">
            <div class="text-sm font-semibold text-base-content/60" role="rowheader">
              {{ row.label }}
            </div>
            <div class="text-[15px]" role="cell">{{ row.dilemma }}</div>
            <div class="text-[15px]" role="cell">{{ row.charybdis }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
