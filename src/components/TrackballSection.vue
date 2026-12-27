<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { trackballModes } from '../content'

const { t } = useI18n()
</script>

<template>
  <section id="trackball" class="bg-base-200 py-16 md:py-20">
    <div class="wrap">
      <div class="mb-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-10">
        <h2 class="h-section max-w-[20ch]">{{ t('trackball.title') }}</h2>
        <p class="muted max-w-[52ch] self-end">{{ t('trackball.intro') }}</p>
      </div>

      <!-- One line per program: where, what, how. -->
      <ul class="border-t border-base-content">
        <li
          v-for="m in trackballModes"
          :key="m"
          class="grid grid-cols-1 gap-x-8 gap-y-1 border-b border-base-content/15 py-4 md:grid-cols-[15rem_1fr_1.5fr] md:items-baseline"
        >
          <p class="muted text-[15px]">{{ t(`trackball.items.${m}.label`) }}</p>
          <h3 class="h-item text-[15px] leading-6">{{ t(`trackball.items.${m}.title`) }}</h3>
          <p class="muted text-[15px]">{{ t(`trackball.items.${m}.text`) }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
