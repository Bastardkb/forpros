<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section id="about" class="border-t-2 border-base-content py-14">
    <div class="wrap grid grid-cols-1 gap-4 md:grid-cols-[1fr_2fr] md:gap-10">
      <h2 class="h-section">{{ t('about.title') }}</h2>
      <p class="muted max-w-[58ch] text-lg">
        {{ t('about.text') }}
      </p>
    </div>
  </section>
</template>
