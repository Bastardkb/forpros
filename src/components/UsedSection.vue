<script setup lang="ts">
const reasons = [
  {
    title: 'Expect an adjustment',
    text: 'Typing feels different at first because your hands are in new positions. Give it a few weeks of regular use.',
  },
  {
    title: 'Try it for 30 days',
    text: 'You have 30 days to see how it feels at your own desk, and you can return it within that time.',
  },
  {
    title: 'It grows with you',
    text: 'You can change what each key does at any time, so the keyboard can follow your habits.',
  },
]

const reviews = [
  {
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    author: 'First name, job title',
  },
  {
    quote:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.',
    author: 'First name, job title',
  },
  {
    quote:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    author: 'First name, job title',
  },
]
</script>

<template>
  <section id="used" class="bg-base-200 py-[52px]">
    <div class="mx-auto max-w-[960px] px-5">
      <h2 class="mb-3.5 text-[clamp(26px,5vw,38px)] leading-[1.08] font-black tracking-[-0.025em]">
        Will I get used to it?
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

      <h3 class="mt-9 mb-3.5 text-lg leading-[1.08] font-black tracking-[-0.025em]">
        What customers say
      </h3>
      <div class="mt-[18px] grid grid-cols-1 gap-4 md:grid-cols-3">
        <figure
          v-for="review in reviews"
          :key="review.quote"
          class="m-0 border-2 border-base-content bg-base-100 p-[18px]"
        >
          <p class="mb-3 text-base">{{ review.quote }}</p>
          <cite class="text-sm font-semibold not-italic text-base-content/60">{{
            review.author
          }}</cite>
        </figure>
      </div>
    </div>
  </section>
</template>
