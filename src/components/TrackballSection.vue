<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { trackballModes } from '../content'

const { t } = useI18n()
</script>

<template>
  <section id="trackball" class="border-t border-base-content/20 bg-base-200 py-14">
    <div class="wrap">
      <h2 class="h-section mb-2 max-w-[20ch]">{{ t('trackball.title') }}</h2>
      <p class="muted mb-5 max-w-[58ch]">
        {{ t('trackball.intro') }}
      </p>

      <div class="grid grid-cols-1 sm:grid-cols-2">
        <div
          v-for="m in trackballModes"
          :key="m"
          class="border-b border-base-300 py-5 sm:odd:pr-6 sm:even:pl-6"
        >
          <p class="kicker mb-2">{{ t(`trackball.items.${m}.label`) }}</p>
          <h3 class="h-item mb-1">{{ t(`trackball.items.${m}.title`) }}</h3>
          <p class="muted text-[15px]">{{ t(`trackball.items.${m}.text`) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
