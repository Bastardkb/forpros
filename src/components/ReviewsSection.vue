<script setup lang="ts">
import { onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { WISER_REVIEW_ID } from '../content'

const { t } = useI18n()

// The widget scans the page once when its script loads, so the script is added
// after Vue has rendered the container below (and only once).
onMounted(() => {
  const src = `https://embed.wiserreview.com/embed/${WISER_REVIEW_ID}/widget.js`
  if (document.querySelector(`script[src="${src}"]`)) return
  const script = document.createElement('script')
  script.src = src
  script.defer = true
  document.body.appendChild(script)
})
</script>

<template>
  <section id="reviews" class="py-16 md:py-20">
    <div class="wrap">
      <h2 class="h-section mb-8">{{ t('reviews.title') }}</h2>
      <div data-type="carousel" class="wiser_review_carousel" :data-id="WISER_REVIEW_ID"></div>
    </div>
  </section>
</template>
