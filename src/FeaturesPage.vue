<script setup lang="ts">
import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
import { BRAND, SALES_EMAIL } from './content'

// The features page is English only, like the terms. i18n still drives the header and
// footer, and resets the tab title on a language change, so keep the title in step.
const { locale } = useI18n()
watchEffect(() => {
  void locale.value
  document.title = `Features | ${BRAND}`
})

const included = [
  {
    title: 'Feature-full firmware',
    text: 'Drag-scroll, macros, layers, DPI: all included. Regular updates.',
  },
  {
    title: '3-year warranty',
    text: 'Handcrafted in The Netherlands, EU. Fully covered. We’ve got your back.',
  },
  {
    title: 'Premium materials',
    text: 'Prusament PLA, custom PCBs, selected hardware. Built to outlast.',
  },
  {
    title: 'Rigorous QA',
    text: 'Multiple checkpoints during assembly. Spare parts in every box.',
  },
  {
    title: 'Guides that don’t assume',
    text: 'Illustrated, step-by-step: tweak keymaps with ease.',
  },
  {
    title: 'Future-proof',
    text: 'RP2040, 16MB storage. New features keep coming, backwards compatible.',
  },
  {
    title: 'Real human support',
    text: 'By email. No bots, no AI, just people who know the board.',
  },
  {
    title: 'Open-source',
    text: '3D models, PCB schematics, Bills of Materials and firmware are public. Easy to repair, no lock-in.',
  },
]

// Based on the Argos documentation (docs.bastardkb.com/fw/argos.html).
const customization = [
  {
    title: 'Keymap',
    text: 'Put any key where you want it. Changes are instant and stored on your keyboard: they work anywhere, with no need for compilation.',
  },
  {
    title: 'Layers',
    text: 'Press a layer key and it changes the full keymap. It’s like the Shift key, but turbo-charged. Up to 8 layers, each one configurable.',
  },
  {
    title: 'Pointer modes and DPI',
    text: 'Set the pointer DPI and a precision DPI. Hold a mode key to change what the trackball does: precision, drag-scroll, arrow keys, zoom, volume, tab switch, undo/redo, or four keys of your own. Each mode has its own DPI.',
  },
  {
    title: 'Macros',
    text: 'Create any combination of text, keys, and delays, for the shortcuts you use every day.',
  },
  {
    title: 'Multiple language support',
    text: 'Use an AZERTY, QWERTZ or other national layout? Change it directly in the interface. Set the same language in your OS and the keymap works with no other changes.',
  },
]

const privacy = [
  {
    title: 'No software needed',
    text: 'The computer sees a normal keyboard and mouse. No drivers, no account, nothing to install.',
  },
  {
    title: 'Everything lives on the keyboard',
    text: 'Your keymap and settings are saved on the keyboard itself, not in the cloud or on the computer.',
  },
  {
    title: 'Auditable open-source code',
    text: 'The firmware source code is public, so your IT team can review exactly what runs on the keyboard.',
  },
  {
    title: 'Configuration tool you can run locally',
    text: 'Argos is a web app that runs in your browser, and can be deployed on your own machine or network.',
  },
  {
    title: 'No Bluetooth',
    text: 'Wired USB-C only. Nothing is broadcast wirelessly, and it works where Bluetooth is turned off.',
  },
]

// Technical specifications of the Charybdis, as sold here.
const specs = [
  {
    title: 'Physical',
    rows: [
      ['Material', 'Prusament Galaxy Black PLA'],
      ['Tenting', '30 degrees, included, adjustable'],
      ['Keys', '56'],
    ],
  },
  {
    title: 'Electronics',
    rows: [
      ['MCU', 'RP2040'],
      ['Memory', '16MB flash'],
      ['Connectivity', 'USB-C / TRRS'],
    ],
  },
  {
    title: 'Trackball',
    rows: [
      ['Position', 'Right thumb (left optional)'],
      ['DPI', '400-3600, adjustable by firmware'],
      ['Features', 'Left and right click, scroll, precision move'],
    ],
  },
  {
    title: 'Compatibility',
    rows: [
      ['Switches', 'MX format (Cherry, Gateron, Kailh…)'],
      ['Keycaps', 'MDA, DES, DSA, XDA, SA, MT3'],
      ['OS', 'Windows, macOS, Linux, Android'],
    ],
  },
  {
    title: 'In the box',
    rows: [['Prebuilt', 'Assembled keyboard, keycaps, tents, cables, spare switches and hardware']],
  },
  {
    title: 'Support',
    rows: [
      ['Warranty', '3 years'],
      ['Support', 'Email'],
      ['Origin', 'Dordrecht, The Netherlands'],
    ],
  },
]
</script>

<template>
  <div id="top" class="flex min-h-svh flex-col border-t-[3px] border-base-content font-sans">
    <AppHeader home-href="/" />
    <main class="flex-1">
      <section id="privacy" class="py-14">
        <div class="wrap">
          <h1 class="h-section mb-2 max-w-[20ch]">Private by design.</h1>
          <p class="muted mb-8 max-w-[58ch]">
            Nothing to install, nothing in the cloud, nothing wireless.
          </p>
          <div class="grid grid-cols-1 border-t-2 border-base-content sm:grid-cols-2">
            <div
              v-for="item in privacy"
              :key="item.title"
              class="border-b border-base-300 py-5 sm:odd:pr-6 sm:even:pl-6"
            >
              <h3 class="h-item mb-1">{{ item.title }}.</h3>
              <p class="muted text-[15px]">{{ item.text }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="customization" class="border-t-2 border-base-content py-14">
        <div class="wrap">
          <h2 class="h-section mb-2 max-w-[20ch]">What you can customize.</h2>
          <p class="muted mb-8 max-w-[58ch]">
            All in Argos, from your browser. Settings are saved on the keyboard and work on any
            computer.
          </p>
          <div class="grid grid-cols-1 border-t-2 border-base-content sm:grid-cols-2">
            <div
              v-for="item in customization"
              :key="item.title"
              class="border-b border-base-300 py-5 sm:odd:pr-6 sm:even:pl-6"
            >
              <h3 class="h-item mb-1">{{ item.title }}.</h3>
              <p class="muted text-[15px]">{{ item.text }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="included" class="border-t-2 border-base-content py-14">
        <div class="wrap">
          <h2 class="h-section mb-2 max-w-[20ch]">Here’s everything that you get.</h2>
          <p class="muted mb-8 max-w-[58ch]">Hardware and firmware, built to last.</p>
          <div class="grid grid-cols-1 border-t-2 border-base-content sm:grid-cols-2">
            <div
              v-for="item in included"
              :key="item.title"
              class="border-b border-base-300 py-5 sm:odd:pr-6 sm:even:pl-6"
            >
              <h3 class="h-item mb-1">{{ item.title }}.</h3>
              <p class="muted text-[15px]">{{ item.text }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="specs" class="border-t-2 border-base-content py-14">
        <div class="wrap">
          <h2 class="h-section mb-8">Technical specifications.</h2>
          <p class="kicker mb-4">Charybdis</p>
          <div class="grid grid-cols-1 gap-x-8 border-t-2 border-base-content sm:grid-cols-2">
            <div v-for="group in specs" :key="group.title" class="border-b border-base-300 py-5">
              <h3 class="h-item mb-2">{{ group.title }}</h3>
              <dl class="text-[15px]">
                <div v-for="[label, value] in group.rows" :key="label" class="flex gap-3">
                  <dt class="w-28 shrink-0 font-semibold">{{ label }}</dt>
                  <dd class="muted">{{ value }}</dd>
                </div>
              </dl>
            </div>
          </div>
          <p class="muted mt-8">
            Any questions? Email us at
            <a class="link" :href="`mailto:${SALES_EMAIL}`">{{ SALES_EMAIL }}</a
            >.
          </p>
        </div>
      </section>
    </main>
    <AppFooter />
  </div>
</template>
