<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { reviews } from '../content'

const { t } = useI18n()
</script>

<template>
  <!-- Hidden while the reviews list in content.ts is empty. Text is in the locale files. -->
  <section v-if="reviews.length" id="reviews" class="py-14">
    <div class="wrap">
      <h2 class="h-section mb-8">{{ t('reviews.title') }}</h2>
      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <figure v-for="r in reviews" :key="r" class="border-t-2 border-base-content pt-4">
          <blockquote class="mb-3">
            {{ t('reviews.quoted', { text: t(`reviews.items.${r}.quote`) }) }}
          </blockquote>
          <figcaption class="text-sm">
            <span class="font-semibold">{{ t(`reviews.items.${r}.name`) }}</span>
            <span class="muted">, {{ t(`reviews.items.${r}.role`) }}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
