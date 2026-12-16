<script setup lang="ts">
import snipWrists from '../assets/snip1.webp'
import snipMouse from '../assets/snip3.webp'

const benefits = [
  {
    title: 'Integrated mouse.',
    text: 'A trackball sits directly in the keyboard. No more reaching to the side dozens of times an hour.',
  },
  {
    title: 'Split, so your shoulders stay open.',
    text: 'Put each half at shoulder width. Your hands stop crowding together in front of your chest.',
  },
  {
    title: 'Tented, so your wrists stay straight.',
    text: 'Raise the inner edges and your forearms stop twisting flat. Tents are included and come off when you want.',
  },
  {
    title: 'Deep customization.',
    text: 'Change the keymap to put any key where you want it, and add macros for the shortcuts you use every day.',
  },
  {
    title: 'Set up with clicks. Nothing to install.',
    text: 'Change keys in a web page and the settings are saved on the keyboard. It also works on locked-down company laptops.',
  },
]
</script>

<template>
  <section id="benefits" class="border-t-2 border-base-content py-14">
    <div class="wrap">
      <div class="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <img
          class="block w-full border-2 border-base-content bg-white"
          :src="snipWrists"
          alt="Wrists bent sideways on a normal keyboard, next to straight wrists on a split keyboard"
          loading="lazy"
        />
        <img
          class="block w-full border-2 border-base-content bg-white"
          :src="snipMouse"
          alt="Reaching sideways for a mouse, next to a trackball under the thumb"
          loading="lazy"
        />
      </div>
      <h2 class="h-section mb-2 max-w-[20ch]">Built around your hands, not a typewriter.</h2>
      <p class="muted mb-8 max-w-[58ch]">
        A flat keyboard and a mouse pull your hands together and your arm out to the side, all day.
        This puts them back where they want to be.
      </p>

      <div class="grid grid-cols-1 border-t-2 border-base-content sm:grid-cols-2">
        <div
          v-for="b in benefits"
          :key="b.title"
          class="border-b border-base-300 py-5 sm:odd:pr-6 sm:even:pl-6"
        >
          <h3 class="h-item mb-1">{{ b.title }}</h3>
          <p class="muted text-[15px]">{{ b.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
