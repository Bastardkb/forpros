<script setup lang="ts">
const reasons = [
  { title: 'Your keyboard layout', text: 'Choose AZERTY, QWERTZ, QWERTY, Dvorak or Colemak.' },
  {
    title: 'Locked-down work laptops',
    text: 'It works on laptops where you can\u2019t install software. Plug it in and type.',
  },
  { title: 'Your computer', text: 'Works with Windows, macOS and Linux.' },
]
</script>

<template>
  <section id="works" class="py-[52px]">
    <div class="mx-auto max-w-[960px] px-5">
      <h2 class="mb-3.5 text-[clamp(26px,5vw,38px)] leading-[1.08] font-black tracking-[-0.025em]">
        Will it work for me?
      </h2>
      <div class="mt-[18px] border-t-2 border-base-content">
        <div
          v-for="reason in reasons"
          :key="reason.title"
          class="grid grid-cols-1 gap-1 border-b border-base-300 py-[18px] md:grid-cols-[240px_1fr] md:gap-6"
        >
          <h3 class="text-lg leading-[1.08] font-black tracking-[-0.025em]">{{ reason.title }}</h3>
          <p class="text-base-content/60">{{ reason.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
