<script setup lang="ts">
import snipWrists from '../assets/snip1.webp'
import snipMouse from '../assets/snip3.webp'

const ergonomics = [
  { label: 'Hands', normal: 'Pulled together in front of you', split: 'Placed at shoulder width' },
  { label: 'Wrists', normal: 'Bent sideways to reach the keys', split: 'Kept straight' },
  {
    label: 'Forearms',
    normal: 'Twisted, palms facing down',
    split: 'Turned toward a handshake position when tilted up',
  },
  { label: 'Shoulders', normal: 'Rolled forward and inward', split: 'Open and relaxed' },
  { label: 'Mouse', normal: 'A reach out to the side', split: 'A trackball under your thumb' },
]

const features = [
  {
    title: 'Adjustable tenting',
    text: 'Magnets raise the inner edges up to 30 degrees, and you can change the angle any time. Included.',
  },
  {
    title: 'Highly customizable firmware',
    text: 'Remap any key, build layers and tailor the keyboard to the way you type. Your setup lives in the keyboard.',
  },
  {
    title: 'USB-C everywhere',
    text: 'Connect each half with a single USB-C cable. No dongle, no charging and no batteries.',
  },
  {
    title: 'Palm rests',
    text: 'A place to rest your palms between bursts of typing. Included.',
  },
]

const companies = [
  { title: '3-year warranty', text: 'Parts and repairs covered for three years.' },
  {
    title: 'Made in the EU',
    text: 'Handmade in Dordrecht, with spare parts and replacements on request.',
  },
]

const firmware = [
  {
    title: 'Argos web app',
    text: 'Change what each key does in your browser through the Argos web app. Nothing to install.',
  },
  {
    title: 'Macros',
    text: 'Record macros, shortcuts that type or click for you, and assign them to any key.',
  },
  {
    title: 'RGB config',
    text: 'Set the color of every key and tune the lighting to your taste.',
  },
]

const rowClass =
  'grid grid-cols-1 gap-1 border-b border-base-300 py-[18px] md:grid-cols-[240px_1fr] md:gap-6'
const rowTitleClass = 'text-lg leading-[1.08] font-black tracking-[-0.025em]'
const subheadClass =
  'mb-3.5 text-[clamp(20px,3.6vw,26px)] leading-[1.08] font-black tracking-[-0.025em]'
</script>

<template>
  <section id="split" class="py-[52px]">
    <div class="mx-auto max-w-[960px] px-5">
      <h2 class="mb-3.5 text-[clamp(26px,5vw,38px)] leading-[1.08] font-black tracking-[-0.025em]">
        About our split keyboards
      </h2>

      <h3 :class="subheadClass">Ergonomics</h3>
      <p class="mb-3.5 max-w-[62ch] text-base-content/60">
        It is a normal keyboard cut in two. You place each half where your hand wants to be, instead
        of squeezing both hands together in front of you. Here is what changes for you.
      </p>
      <div
        class="mt-[22px] border-t-2 border-base-content"
        role="table"
        aria-label="Normal versus split keyboard"
      >
        <div class="border-b-2 border-base-content" role="row">
          <div class="grid grid-cols-[minmax(84px,0.7fr)_1fr_1fr] gap-x-3.5 py-3.5" role="row">
            <div role="columnheader"></div>
            <div
              class="text-[clamp(17px,4.6vw,26px)] leading-[1.1] font-black tracking-[-0.02em]"
              role="columnheader"
            >
              Normal keyboard
            </div>
            <div
              class="text-[clamp(17px,4.6vw,26px)] leading-[1.1] font-black tracking-[-0.02em]"
              role="columnheader"
            >
              Split keyboard
            </div>
          </div>
        </div>
        <div v-for="row in ergonomics" :key="row.label" class="border-b border-base-300" role="row">
          <div class="grid grid-cols-[minmax(84px,0.7fr)_1fr_1fr] gap-x-3.5 py-3.5" role="row">
            <div class="text-sm font-semibold text-base-content/60" role="rowheader">
              {{ row.label }}
            </div>
            <div class="text-[15px]" role="cell">{{ row.normal }}</div>
            <div class="text-[15px]" role="cell">{{ row.split }}</div>
          </div>
        </div>
      </div>
      <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <img
          class="block w-full border-2 border-base-content bg-white object-cover"
          :src="snipWrists"
          alt="A normal keyboard with wrists bent sideways, next to a split keyboard with straight wrists"
        />
        <img
          class="block w-full border-2 border-base-content bg-white object-cover"
          :src="snipMouse"
          alt="Reaching sideways for a mouse, next to a trackball under the thumb on a split keyboard"
        />
      </div>
      <p class="mt-4 text-sm text-base-content/60">
        In short: less twisting and reaching, and a more relaxed posture over a full workday. This is
        about comfort and posture. DigitErgo keyboards are ergonomic office equipment, not medical
        devices, and we make no medical claims.
      </p>

      <h3 :class="['mt-9', subheadClass]">Our technical features</h3>
      <div class="mt-[18px] border-t-2 border-base-content">
        <div v-for="feature in features" :key="feature.title" :class="rowClass">
          <h4 :class="rowTitleClass">{{ feature.title }}</h4>
          <p class="text-base-content/60">{{ feature.text }}</p>
        </div>
      </div>

      <h3 :class="['mt-9', subheadClass]">For companies</h3>
      <div class="mt-[18px] border-t-2 border-base-content">
        <div v-for="item in companies" :key="item.title" :class="rowClass">
          <h4 :class="rowTitleClass">{{ item.title }}</h4>
          <p class="text-base-content/60">{{ item.text }}</p>
        </div>
      </div>

      <h3 :class="['mt-9', subheadClass]">Firmware details</h3>
      <div class="mt-[18px] border-t-2 border-base-content">
        <div v-for="item in firmware" :key="item.title" :class="rowClass">
          <h4 :class="rowTitleClass">{{ item.title }}</h4>
          <p class="text-base-content/60">{{ item.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
