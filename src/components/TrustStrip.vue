<script setup lang="ts">
const items = [
  { title: '3-year warranty', text: 'Parts and repairs covered' },
  { title: '30-day returns', text: 'Time to try it at your desk' },
  { title: 'Made in the EU', text: 'Handmade in Dordrecht' },
  { title: 'Ships internationally', text: 'Delivery in about 2 weeks' },
]
</script>

<template>
  <div class="border-t-2 border-t-base-content border-b border-b-base-300">
    <div
      class="mx-auto grid max-w-[960px] grid-cols-2 gap-x-3 gap-y-3.5 px-5 py-4 md:grid-cols-4"
    >
      <div v-for="item in items" :key="item.title">
        <b class="block text-[15px] leading-tight font-black">{{ item.title }}</b>
        <span class="mt-0.5 block text-[13px] text-base-content/60">{{ item.text }}</span>
      </div>
    </div>
  </div>
</template>
