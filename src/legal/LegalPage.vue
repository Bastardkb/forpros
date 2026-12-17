<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '../components/AppFooter.vue'
import AppHeader from '../components/AppHeader.vue'
import { BRAND, company, SALES_EMAIL, SITE_URL } from '../content'
import type { AppLocale } from '../i18n'
import type { LegalDocs } from './types'

// A legal page (terms, privacy, returns) in the visitor's language. The text lives in
// src/legal/<page>/<lang>.ts. It is our own content, so it is rendered as HTML.
const props = defineProps<{ docs: LegalDocs }>()

const { locale } = useI18n()
const doc = computed(() => props.docs[locale.value as AppLocale] ?? props.docs.en)

const values: Record<string, string> = {
  brand: BRAND,
  operator: company.operator,
  kvk: company.kvk,
  email: `<a class="link" href="mailto:${SALES_EMAIL}">${SALES_EMAIL}</a>`,
  site: `<a class="link" href="${SITE_URL}">${SITE_URL.replace(/^https?:\/\//, '')}</a>`,
}
const fill = (s: string) => s.replace(/\{(\w+)\}/g, (m, key: string) => values[key] ?? m)

const blocks = computed(() =>
  doc.value.blocks.map((b) => {
    if ('h' in b) return { kind: 'h' as const, html: fill(b.h) }
    if ('p' in b) return { kind: 'p' as const, html: fill(b.p) }
    if ('note' in b) return { kind: 'note' as const, html: fill(b.note) }
    if ('ol' in b) return { kind: 'ol' as const, items: b.ol.map(fill) }
    return { kind: 'steps' as const, items: b.steps.map(fill) }
  }),
)

// i18n resets the tab title and meta description on a language change; set them after it.
watchEffect(() => {
  document.title = `${doc.value.tabTitle ?? doc.value.title} | ${BRAND}`
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', fill(doc.value.description))
})
</script>

<template>
  <div id="top" class="flex min-h-svh flex-col border-t-[3px] border-base-content font-sans">
    <AppHeader home-href="/" />
    <main class="flex-1 py-14">
      <article class="wrap legal max-w-[760px]">
        <h1 class="h-section mt-2">{{ doc.title }}</h1>
        <p v-if="doc.updated" class="muted">{{ doc.updated }}</p>
        <p v-if="doc.notice" class="muted">{{ doc.notice }}</p>
        <template v-for="(b, i) in blocks" :key="`${locale}-${i}`">
          <h2 v-if="b.kind === 'h'" v-html="b.html" />
          <p v-else-if="b.kind === 'p'" v-html="b.html" />
          <p v-else-if="b.kind === 'note'" class="muted mt-10" v-html="b.html" />
          <ol v-else :class="b.kind === 'ol' ? 'alpha' : 'steps'">
            <li v-for="(item, j) in b.items" :key="j" v-html="item" />
          </ol>
        </template>
      </article>
    </main>
    <AppFooter />
  </div>
</template>

<style>
@reference '../style.css';

.legal h2 {
  @apply mt-10 mb-3 font-display text-xl leading-[1.15] font-black tracking-[-0.02em];
}
.legal p {
  @apply mt-3;
}
.legal ol.alpha {
  @apply mt-2 list-[lower-alpha] space-y-1 pl-6;
}
.legal ol.steps {
  @apply mt-2 list-decimal space-y-1 pl-6;
}
</style>
