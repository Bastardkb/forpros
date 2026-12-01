<script setup lang="ts">
const items = [
  {
    title: 'A trackball under your thumb',
    text: 'Move the pointer without leaving the keyboard, so there is no more reaching for a mouse.',
  },
  {
    title: 'Keys in columns',
    text: 'Keys line up with the way your fingers move, so they travel up and down instead of stretching sideways.',
  },
  {
    title: 'Tenting up to 30 degrees',
    text: 'Magnets let you raise the inner edges up to 30 degrees, and change the angle any time. Included.',
  },
  {
    title: 'Lighting on every key',
    text: 'Each key can light up in its own color. Included.',
  },
  {
    title: 'Palm rests',
    text: 'A place to rest your palms between bursts of typing.',
  },
  {
    title: 'USB-C connection',
    text: 'Connect each half with a single USB-C cable. No dongle, no charging and no batteries.',
  },
  {
    title: 'Make it yours',
    text: 'In your browser you can change what each key does, record macros (shortcuts that type or click for you) and set up the trackball. Nothing to install.',
  },
  {
    title: '3-year warranty, made in the EU',
    text: 'Handmade in Dordrecht, with spare parts and replacements on request.',
  },
]
</script>

<template>
  <section id="ours" class="bg-base-200 py-[52px]">
    <div class="mx-auto max-w-[960px] px-5">
      <h2 class="mb-3.5 text-[clamp(26px,5vw,38px)] leading-[1.08] font-black tracking-[-0.025em]">
        What you get with ours
      </h2>
      <div class="mt-[18px] grid grid-cols-1 gap-x-9 md:grid-cols-2">
        <div v-for="item in items" :key="item.title" class="border-t border-base-300 py-4">
          <h3 class="mb-1 text-lg leading-[1.08] font-black tracking-[-0.025em]">
            {{ item.title }}
          </h3>
          <p class="text-[15px] text-base-content/60">{{ item.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
