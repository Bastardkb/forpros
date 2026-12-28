<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import argosImg from '../assets/argos-keymap.webp'
import mouseImg from '../assets/mouse-comparison.webp'
import wristsImg from '../assets/wrists-comparison.webp'
import { benefitRows } from '../content'

const { t } = useI18n()

const images = {
  mouse: { src: mouseImg, alt: 'benefits.imgMouse', width: 819, height: 271 },
  wrists: { src: wristsImg, alt: 'benefits.imgWrists', width: 759, height: 279 },
  argos: { src: argosImg, alt: 'benefits.imgArgos', width: 1950, height: 765 },
}
</script>

<template>
  <section id="benefits" class="py-16 md:py-20">
    <div class="wrap">
      <h2 class="h-section max-w-[22ch]">{{ t('benefits.title') }}</h2>
      <p class="muted mt-4 max-w-[62ch]">{{ t('benefits.intro') }}</p>

      <div
        v-for="row in benefitRows"
        :key="row.img"
        class="mt-10 grid grid-cols-1 items-center gap-x-12 gap-y-5 md:grid-cols-[7fr_5fr]"
      >
        <img
          class="block h-auto w-full"
          :src="images[row.img].src"
          :width="images[row.img].width"
          :height="images[row.img].height"
          :alt="t(images[row.img].alt)"
          loading="lazy"
        />
        <div class="space-y-5">
          <div v-for="b in row.items" :key="b">
            <h3 class="h-item mb-1">{{ t(`benefits.items.${b}.title`) }}</h3>
            <p class="muted max-w-[52ch] text-[15px]">{{ t(`benefits.items.${b}.text`) }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
