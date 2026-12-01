<script setup lang="ts">
const items = [
  { title: '3-year warranty', text: 'Parts and repairs covered' },
  { title: '30-day returns', text: 'Time to try it at your desk' },
  { title: 'Made in the EU', text: 'Handmade in Dordrecht' },
  { title: 'Ships internationally', text: 'Delivery in about 2 weeks' },
]
</script>

<template>
  <div class="border-y border-base-300 bg-base-200">
    <div class="mx-auto grid max-w-5xl grid-cols-2 gap-x-3 gap-y-4 px-4 py-4 md:grid-cols-4">
      <div v-for="item in items" :key="item.title">
        <b class="block text-[15px] leading-tight font-black">{{ item.title }}</b>
        <span class="mt-0.5 block text-[13px] text-base-content/60">{{ item.text }}</span>
      </div>
    </div>
  </div>
</template>
