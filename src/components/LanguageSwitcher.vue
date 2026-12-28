<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { setLocale, SUPPORTED_LOCALES } from '../i18n'

const { t, locale } = useI18n()
</script>

<template>
  <!-- Each language is listed in its own name, so visitors can find theirs. -->
  <!-- The negative margin lines the arrow up with the page edge when nothing follows it. -->
  <select
    class="select select-ghost select-xs w-auto text-sm md:-mr-[18px]"
    :aria-label="t('language.label')"
    :value="locale"
    @change="setLocale(($event.target as HTMLSelectElement).value)"
  >
    <option v-for="code in SUPPORTED_LOCALES" :key="code" :value="code" :lang="code">
      {{ t('language.name', {}, { locale: code }) }}
    </option>
  </select>
</template>
