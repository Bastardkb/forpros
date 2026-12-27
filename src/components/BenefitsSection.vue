<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import snipWrists from '../assets/snip1.webp'
import snipMouse from '../assets/snip3.webp'
import { benefits } from '../content'

const { t } = useI18n()
</script>

<template>
  <section id="benefits" class="border-t border-base-content/20 py-14">
    <div class="wrap">
      <!-- Column widths follow the photos' aspect ratios, so both end up the same height. -->
      <div class="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-[272fr_302fr]">
        <img
          class="block w-full bg-white"
          :src="snipWrists"
          :alt="t('benefits.imgWrists')"
          loading="lazy"
        />
        <img
          class="block w-full bg-white"
          :src="snipMouse"
          :alt="t('benefits.imgMouse')"
          loading="lazy"
        />
      </div>
      <h2 class="h-section mb-4 max-w-[20ch]">{{ t('benefits.title') }}</h2>
      <p class="muted mb-8 max-w-[58ch]">
        {{ t('benefits.intro') }}
      </p>

      <div class="grid grid-cols-1 sm:grid-cols-2">
        <div
          v-for="b in benefits"
          :key="b"
          class="border-b border-base-300 py-5 sm:odd:pr-6 sm:even:pl-6 sm:last:odd:col-span-2"
        >
          <h3 class="h-item mb-1">{{ t(`benefits.items.${b}.title`) }}</h3>
          <p class="muted max-w-[58ch] text-[15px]">{{ t(`benefits.items.${b}.text`) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
