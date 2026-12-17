<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { SALES_EMAIL } from '../content'

const { t } = useI18n()

// Plain-text email the visitor copies into their own mail client.
const template = computed(() => t('quote.template'))
const mailto = computed(
  () => `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(t('quote.subject'))}`,
)

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  try {
    await navigator.clipboard.writeText(template.value)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), 2000)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <section id="quote" class="border-t border-base-content/20 bg-base-200 py-14">
    <div class="wrap grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.6fr] md:gap-10">
      <div>
        <h2 class="h-section mb-3">{{ t('quote.title') }}</h2>
        <p class="muted mb-3">
          {{ t('quote.intro') }}
        </p>
        <i18n-t keypath="quote.orEmail" tag="p" class="muted text-[15px]" scope="global">
          <template #email>
            <a class="link font-semibold text-base-content" :href="mailto">{{ SALES_EMAIL }}</a>
          </template>
        </i18n-t>
      </div>

      <details class="group self-start border-2 border-base-content/20 bg-base-100">
        <summary
          class="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-semibold [&::-webkit-details-marker]:hidden"
        >
          {{ t('quote.templateTitle') }}
          <span aria-hidden="true" class="transition-transform group-open:rotate-45">+</span>
        </summary>
        <div class="border-t border-base-content/20 p-4">
          <pre class="mb-4 whitespace-pre-wrap font-mono text-sm">{{ template }}</pre>
          <div class="flex flex-wrap items-center gap-3">
            <button type="button" class="btn btn-primary" @click="copy">
              {{ copied ? t('quote.copied') : t('quote.copy') }}
            </button>
            <a class="btn btn-neutral" :href="mailto">{{ t('quote.emailSales') }}</a>
          </div>
          <p class="sr-only" role="status" aria-live="polite">
            {{ copied ? t('quote.copied') : '' }}
          </p>
        </div>
      </details>
    </div>
  </section>
</template>
