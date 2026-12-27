<script setup lang="ts">
import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
import { BRAND, SALES_EMAIL } from './content'

// Copy lives in src/locales/*.json under "features". i18n resets the tab title and meta
// description to the landing page's on a language change, so keep both in step here.
const { t, locale } = useI18n()
watchEffect(() => {
  void locale.value
  document.title = `${t('header.features')} | ${BRAND}`
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', t('features.description', { brand: BRAND }))
})

// Each list is the order of features.<section>.items.<key> in the locale files.
const sections = [
  {
    id: 'privacy',
    items: ['noSoftware', 'onKeyboard', 'openSource', 'localTool', 'noBluetooth'],
  },
  // Based on the Argos documentation (docs.bastardkb.com/fw/argos.html).
  {
    id: 'customization',
    items: ['keymap', 'layers', 'pointer', 'macros', 'languages'],
  },
  {
    id: 'included',
    items: [
      'firmware',
      'warranty',
      'materials',
      'qa',
      'guides',
      'futureProof',
      'support',
      'openSource',
    ],
  },
] as const

// Technical specifications of the Charybdis, as sold here. Each row is a label key under
// features.specs.labels, and either a fixed value (names and numbers, the same in every
// language) or none, in which case the value is features.specs.values.<label key>.
const specs: { group: string; rows: [string, string?][] }[] = [
  {
    group: 'physical',
    rows: [['material', 'Prusament Galaxy Black PLA'], ['tenting'], ['keys', '56']],
  },
  {
    group: 'electronics',
    rows: [['mcu', 'RP2040'], ['memory'], ['connectivity', 'USB-C / TRRS']],
  },
  { group: 'trackball', rows: [['position'], ['dpi'], ['features']] },
  {
    group: 'compatibility',
    rows: [
      ['switches'],
      ['keycaps', 'MDA, DES, DSA, XDA, SA, MT3'],
      ['os', 'Windows, macOS, Linux, Android'],
    ],
  },
  { group: 'box', rows: [['prebuilt']] },
  { group: 'support', rows: [['warranty'], ['support'], ['origin']] },
]
</script>

<template>
  <div id="top" class="flex min-h-svh flex-col border-t-[3px] border-base-content font-sans">
    <AppHeader home-href="/" />
    <main class="flex-1">
      <section
        v-for="(section, i) in sections"
        :id="section.id"
        :key="section.id"
        class="py-14"
        :class="{ 'border-t border-base-content/20': i > 0 }"
      >
        <div class="wrap">
          <component :is="i === 0 ? 'h1' : 'h2'" class="h-section mb-4 max-w-[20ch]">
            {{ t(`features.${section.id}.title`) }}
          </component>
          <p class="muted mb-8 max-w-[58ch]">
            {{ t(`features.${section.id}.intro`) }}
          </p>
          <div class="grid grid-cols-1 border-t-2 border-base-content sm:grid-cols-2">
            <div
              v-for="item in section.items"
              :key="item"
              class="border-b border-base-300 py-5 sm:odd:pr-6 sm:even:pl-6 sm:last:odd:col-span-2"
            >
              <h3 class="h-item mb-1">{{ t(`features.${section.id}.items.${item}.title`) }}.</h3>
              <p class="muted max-w-[58ch] text-[15px]">
                {{ t(`features.${section.id}.items.${item}.text`) }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="specs" class="border-t border-base-content/20 py-14">
        <div class="wrap">
          <h2 class="h-section mb-8">{{ t('features.specs.title') }}</h2>
          <p class="kicker mb-4">Charybdis</p>
          <div class="grid grid-cols-1 gap-x-8 border-t-2 border-base-content sm:grid-cols-2">
            <div v-for="spec in specs" :key="spec.group" class="border-b border-base-300 py-5">
              <h3 class="h-item mb-2">
                {{ t(`features.specs.groups.${spec.group}`) }}
              </h3>
              <dl class="text-[15px]">
                <div v-for="[label, value] in spec.rows" :key="label" class="flex gap-3">
                  <dt class="w-28 shrink-0 font-semibold">
                    {{ t(`features.specs.labels.${label}`) }}
                  </dt>
                  <dd class="muted">
                    {{ value ?? t(`features.specs.values.${label}`) }}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
          <i18n-t keypath="features.specs.questions" tag="p" class="muted mt-8" scope="global">
            <template #email>
              <a class="link" :href="`mailto:${SALES_EMAIL}`">{{ SALES_EMAIL }}</a>
            </template>
          </i18n-t>
        </div>
      </section>
    </main>
    <AppFooter />
  </div>
</template>
