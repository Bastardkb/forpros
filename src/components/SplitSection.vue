<script setup lang="ts">
const rows = [
  { label: 'Hands', normal: 'Pulled together in front of you', split: 'Placed at shoulder width' },
  { label: 'Wrists', normal: 'Bent sideways to reach the keys', split: 'Kept straight' },
  {
    label: 'Forearms',
    normal: 'Twisted, palms facing down',
    split: 'Turned toward a handshake position when tilted up',
  },
  { label: 'Shoulders', normal: 'Rolled forward and inward', split: 'Open and relaxed' },
  { label: 'Mouse', normal: 'A reach out to the side', split: 'A trackball under your thumb' },
]
</script>

<template>
  <section id="split" class="py-[52px]">
    <div class="mx-auto max-w-[960px] px-5">
      <h2 class="mb-3.5 text-[clamp(26px,5vw,38px)] leading-[1.08] font-black tracking-[-0.025em]">
        What is a split keyboard?
      </h2>
      <p class="mb-3.5 max-w-[62ch] text-base-content/60">
        It is a normal keyboard cut in two. You place each half where your hand wants to be, instead
        of squeezing both hands together in front of you. Here is what changes for you.
      </p>
      <div
        class="mt-[22px] border-t-2 border-base-content"
        role="table"
        aria-label="Normal versus split keyboard"
      >
        <div class="border-b-2 border-base-content" role="row">
          <div
            class="grid grid-cols-[minmax(84px,0.7fr)_1fr_1fr] gap-x-3.5 py-3.5"
            role="row"
          >
            <div role="columnheader"></div>
            <div
              class="text-[clamp(17px,4.6vw,26px)] leading-[1.1] font-black tracking-[-0.02em]"
              role="columnheader"
            >
              Normal keyboard
            </div>
            <div
              class="text-[clamp(17px,4.6vw,26px)] leading-[1.1] font-black tracking-[-0.02em]"
              role="columnheader"
            >
              Split keyboard
            </div>
          </div>
        </div>
        <div
          v-for="row in rows"
          :key="row.label"
          class="border-b border-base-300"
          role="row"
        >
          <div class="grid grid-cols-[minmax(84px,0.7fr)_1fr_1fr] gap-x-3.5 py-3.5" role="row">
            <div class="text-sm font-semibold text-base-content/60" role="rowheader">
              {{ row.label }}
            </div>
            <div class="text-[15px]" role="cell">{{ row.normal }}</div>
            <div class="text-[15px]" role="cell">{{ row.split }}</div>
          </div>
        </div>
      </div>
      <p class="mt-4 text-sm text-base-content/60">
        In short: less twisting and reaching, and a more relaxed posture over a full workday. This is
        about comfort and posture. DigitErgo keyboards are ergonomic office equipment, not medical
        devices, and we make no medical claims.
      </p>
    </div>
  </section>
</template>
