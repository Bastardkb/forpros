<script setup lang="ts">
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
import BoardsSection from './components/BoardsSection.vue'
import ExplanationsSection from './components/ExplanationsSection.vue'
import HeroSection from './components/HeroSection.vue'
import QuoteSection from './components/QuoteSection.vue'
</script>

<template>
  <div id="top" class="flex min-h-svh flex-col border-t-[3px] border-base-content font-sans">
    <AppHeader />
    <main class="flex-1">
      <HeroSection />
      <BoardsSection />
      <!-- <TrustStrip /> -->
      <ExplanationsSection />
      <QuoteSection />
    </main>
    <AppFooter />
  </div>
</template>
