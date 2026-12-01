<script setup lang="ts">
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
import HeroSection from './components/HeroSection.vue'
import TrustStrip from './components/TrustStrip.vue'
</script>

<template>
  <div id="top" class="flex min-h-svh flex-col border-t-[3px] border-base-content font-sans">
    <AppHeader />
    <main class="flex-1">
      <HeroSection />
      <TrustStrip />
    </main>
    <AppFooter />
  </div>
</template>
