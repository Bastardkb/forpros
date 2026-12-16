<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section class="wrap pt-10 pb-2 md:pt-14">
    <h1 class="h-display max-w-[18ch]">{{ t('hero.title') }}</h1>
  </section>
</template>
