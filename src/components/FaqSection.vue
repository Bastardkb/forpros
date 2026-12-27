<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { faq } from '../content'

const { t } = useI18n()
</script>

<template>
  <section id="faq" class="py-16 md:py-20">
    <div class="wrap grid grid-cols-1 gap-6 md:grid-cols-[1fr_2fr] md:gap-10">
      <h2 class="h-section">{{ t('faq.title') }}</h2>
      <div class="border-t border-base-content">
        <details v-for="item in faq" :key="item" class="group border-b border-base-300">
          <summary
            class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium"
          >
            {{ t(`faq.items.${item}.q`) }}
            <span class="text-xl leading-none transition-transform duration-150 group-open:rotate-45" aria-hidden="true"
              >+</span
            >
          </summary>
          <p class="muted max-w-[62ch] pb-4">{{ t(`faq.items.${item}.a`) }}</p>
        </details>
      </div>
    </div>
  </section>
</template>
