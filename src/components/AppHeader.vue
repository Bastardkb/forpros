<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { BRAND } from '../content'
import logo from '../assets/logo.png'
import LanguageSwitcher from './LanguageSwitcher.vue'

// The landing page scrolls to its top; other pages link back to the landing page.
withDefaults(defineProps<{ homeHref?: string }>(), { homeHref: '#top' })

const { t } = useI18n()

// Below the md breakpoint the links collapse into a dropdown menu.
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement>()

function onKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !menuOpen.value) return
  menuOpen.value = false
  menuButton.value?.focus()
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <!-- Greys out the page behind the open menu; a tap on it closes the menu. -->
  <div
    v-show="menuOpen"
    class="fixed inset-0 z-15 bg-neutral/50 md:hidden"
    aria-hidden="true"
    @click="menuOpen = false"
  ></div>
  <header class="sticky top-0 z-20 border-b border-base-300 bg-base-100">
    <div class="wrap flex items-center gap-3 py-3">
      <a :href="homeHref" class="shrink-0">
        <img :src="logo" :alt="BRAND" width="333" height="92" class="h-7 w-auto" />
      </a>
      <!-- Hidden between md and lg, where the full links leave no room for it. -->
      <span
        class="muted hidden text-base leading-none sm:inline md:hidden lg:inline"
        aria-hidden="true"
        >·</span
      >
      <span
        class="muted hidden text-base leading-none font-normal sm:inline md:hidden lg:inline"
      >
        {{ t('header.tagline') }}
      </span>
      <div class="ml-auto flex items-center gap-3 md:gap-6">
        <a
          href="https://bastardkb.com/"
          target="_blank"
          rel="noopener"
          class="link-hover hidden text-[15px] font-semibold md:inline"
          >{{ t('header.personal') }}</a
        >
        <a href="/features/" class="link-hover hidden text-[15px] font-semibold md:inline">{{
          t('header.features')
        }}</a>
        <LanguageSwitcher class="self-center" />
        <button
          ref="menuButton"
          type="button"
          class="btn btn-square btn-ghost btn-sm md:hidden"
          :aria-label="t('header.menu')"
          :aria-expanded="menuOpen"
          aria-controls="header-menu"
          @click="menuOpen = !menuOpen"
        >
          <svg
            viewBox="0 0 24 24"
            class="size-6"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path :d="menuOpen ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'" />
          </svg>
        </button>
      </div>
    </div>
    <nav
      v-show="menuOpen"
      id="header-menu"
      :aria-label="t('header.menu')"
      class="absolute inset-x-0 top-full border-y border-base-300 bg-base-100 md:hidden"
    >
      <div class="wrap flex flex-col divide-y divide-base-300" @click="menuOpen = false">
        <a href="/features/" class="link-hover py-4 font-semibold">{{ t('header.features') }}</a>
        <a
          href="https://bastardkb.com/"
          target="_blank"
          rel="noopener"
          class="link-hover py-4 font-semibold"
          >{{ t('header.personal') }}</a
        >
      </div>
    </nav>
  </header>
</template>
