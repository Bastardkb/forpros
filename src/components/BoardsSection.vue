<script setup lang="ts">
import charybdis from '../assets/PXL_20241023_153055325-edit-3-1536x768.webp'
import dilemmaTrackball from '../assets/PXL_20260930_101952938-2-1536x521.webp'

const boards = [
  {
    name: 'Dilemma Trackball',
    level: 'Beginner',
    price: 'From €229',
    src: dilemmaTrackball,
    alt: 'Dilemma Trackball split keyboard with a red trackball',
    text: 'A compact, low-profile split keyboard with 36 keys and a trackball under your thumb. The simplest way to try a split layout without changing much at your desk.',
  },
  {
    name: 'Charybdis',
    level: 'Advanced',
    price: 'From €395',
    src: charybdis,
    alt: 'Charybdis split keyboard with a red trackball',
    text: 'A full-size 56-key split keyboard with standard-height keys and a built-in trackball. Made for people who want every key within reach while keeping their hands apart.',
  },
]
</script>

<template>
  <section id="keyboards" class="py-[52px]">
    <div class="mx-auto max-w-[960px] px-5">
      <div class="mt-[22px] grid grid-cols-1 gap-4 md:grid-cols-2">
        <article
          v-for="board in boards"
          :key="board.name"
          class="flex flex-col border-2 border-base-content bg-base-100 p-[18px]"
        >
          <div class="relative mb-4">
            <img
              class="block w-full bg-white"
              :src="board.src"
              :alt="board.alt"
            />
          </div>
          <h3 class="mb-1 text-lg leading-[1.08] font-black tracking-[-0.025em]">
            {{ board.name }}
          </h3>
          <p class="mb-3 text-[15px] text-base-content/60">{{ board.text }}</p>
          <div class="mt-auto flex items-center justify-between gap-3">
            <span class="text-sm font-semibold text-base-content/60">
              {{ board.price }} <span class="font-normal">excl. VAT</span>
            </span>
            <a class="btn btn-outline btn-sm" href="#quote">Contact us</a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
