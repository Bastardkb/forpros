<script setup lang="ts">
import AboutSection from './components/AboutSection.vue'
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
import BenefitsSection from './components/BenefitsSection.vue'
import BoardsSection from './components/BoardsSection.vue'
import CompareSection from './components/CompareSection.vue'
import FaqSection from './components/FaqSection.vue'
import HeroSection from './components/HeroSection.vue'
import ManagerSection from './components/ManagerSection.vue'
import QuoteSection from './components/QuoteSection.vue'
import ReviewsSection from './components/ReviewsSection.vue'
import TrackballSection from './components/TrackballSection.vue'
</script>

<template>
  <div id="top" class="flex min-h-svh flex-col border-t-[3px] border-base-content font-sans">
    <AppHeader />
    <main class="flex-1">
      <HeroSection />
      <BoardsSection />
      <TrackballSection />
      <BenefitsSection />
      <ManagerSection />
      <ReviewsSection />
      <CompareSection />
      <AboutSection />
      <QuoteSection />
      <FaqSection />
    </main>
    <AppFooter />
  </div>
</template>
