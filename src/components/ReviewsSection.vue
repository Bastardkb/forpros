<script setup lang="ts">
import { reviews } from '../content'
</script>

<template>
  <!-- Hidden until real quotes are added in content.ts. -->
  <section v-if="reviews.length" id="reviews" class="py-14">
    <div class="wrap">
      <h2 class="h-section mb-8">What people say.</h2>
      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <figure v-for="r in reviews" :key="r.name" class="border-t-2 border-base-content pt-4">
          <blockquote class="mb-3">“{{ r.quote }}”</blockquote>
          <figcaption class="text-sm">
            <span class="font-semibold">{{ r.name }}</span>
            <span class="muted">, {{ r.role }}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
