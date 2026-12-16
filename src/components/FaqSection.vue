<script setup lang="ts">
import { faq } from '../content'
</script>

<template>
  <section id="faq" class="py-14">
    <div class="wrap">
      <h2 class="h-section mb-6">Questions.</h2>
      <div class="border-t-2 border-base-content">
        <details v-for="item in faq" :key="item.q" class="group border-b border-base-300">
          <summary
            class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold"
          >
            {{ item.q }}
            <span class="text-xl leading-none text-primary group-open:rotate-45" aria-hidden="true"
              >+</span
            >
          </summary>
          <p class="muted max-w-[62ch] pb-4">{{ item.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>
