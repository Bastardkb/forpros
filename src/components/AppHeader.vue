<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { BRAND } from '../content'
import logo from '../assets/logo.png'
import LanguageSwitcher from './LanguageSwitcher.vue'

// The landing page scrolls to its top; other pages link back to the landing page.
withDefaults(defineProps<{ homeHref?: string }>(), { homeHref: '#top' })

const { t } = useI18n()
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-base-300 bg-base-100">
    <div class="wrap flex items-center gap-3 py-3">
      <a :href="homeHref" class="shrink-0">
        <img :src="logo" :alt="BRAND" width="333" height="92" class="h-7 w-auto" />
      </a>
      <span class="muted hidden text-base leading-none sm:inline" aria-hidden="true">·</span>
      <span class="muted hidden text-base leading-none font-normal sm:inline">
        {{ t('header.tagline') }}
      </span>
      <div class="ml-auto flex items-center gap-4 sm:gap-6">
        <a
          href="https://bastardkb.com/"
          target="_blank"
          rel="noopener"
          class="link-hover text-[15px] font-semibold"
          >{{ t('header.personal') }}</a
        >
        <a href="/features/" class="link-hover text-[15px] font-semibold">{{
          t('header.features')
        }}</a>
        <LanguageSwitcher class="self-center" />
      </div>
    </div>
  </header>
</template>
