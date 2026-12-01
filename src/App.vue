<script setup lang="ts">
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
import BoardsSection from './components/BoardsSection.vue'
import HeroSection from './components/HeroSection.vue'
import OursSection from './components/OursSection.vue'
import QuoteSection from './components/QuoteSection.vue'
import SplitSection from './components/SplitSection.vue'
import TrustStrip from './components/TrustStrip.vue'
import UsedSection from './components/UsedSection.vue'
import WorksSection from './components/WorksSection.vue'
import WorkSection from './components/WorkSection.vue'
</script>

<template>
  <div id="top" class="flex min-h-svh flex-col border-t-[3px] border-base-content font-sans">
    <AppHeader />
    <main class="flex-1">
      <HeroSection />
      <BoardsSection />
      <TrustStrip />
      <SplitSection />
      <UsedSection />
      <OursSection />
      <WorksSection />
      <WorkSection />
      <QuoteSection />
    </main>
    <AppFooter />
  </div>
</template>
