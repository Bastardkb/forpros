<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { BRAND } from '../content'
import LanguageSwitcher from './LanguageSwitcher.vue'

// The landing page scrolls to its top; other pages link back to the landing page.
withDefaults(defineProps<{ homeHref?: string }>(), { homeHref: '#top' })

const { t } = useI18n()
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-base-300 bg-base-100">
    <div class="wrap flex items-baseline gap-3 py-3">
      <a :href="homeHref" class="font-display text-[22px] leading-none font-black tracking-[-0.04em]">
        {{ BRAND }}
      </a>
      <span class="muted hidden text-base leading-none sm:inline" aria-hidden="true">·</span>
      <span class="muted hidden text-base leading-none font-normal sm:inline">
        {{ t('header.tagline') }}
      </span>
      <LanguageSwitcher class="ml-auto self-center" />
    </div>
  </header>
</template>
