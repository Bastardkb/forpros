<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { boards, SALES_OPEN, trust, type Board } from '../content'
import { useFormatPrice } from '../i18n'

const { t } = useI18n()
const formatPrice = useFormatPrice()

// Keycap choice is hidden for now; Buy uses the first option.
function keycapFor(board: Board) {
  return board.keycaps[0]!
}

// Without a Stripe link yet, Buy sends the visitor to the quote section instead of a dead end.
function buyHref(board: Board) {
  return keycapFor(board).stripeLink || '#quote'
}
</script>

<template>
  <section id="keyboards" class="pt-6 pb-14">
    <div class="wrap">
      <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
        <article
          v-for="board in boards"
          :key="board.id"
          class="flex min-w-0 flex-col"
        >
          <img
            class="block aspect-[2/1] w-full bg-white object-contain"
            :src="board.img"
            :alt="t(`boards.${board.key}.alt`)"
            loading="lazy"
          />
          <div class="flex flex-1 flex-col border-t border-base-300 py-5">
            <h3 class="mb-2 font-display text-2xl leading-tight font-black tracking-[-0.03em]">
              {{ board.name }}
            </h3>
            <p class="mb-4 text-base text-base-content/85">
              {{ t(`boards.${board.key}.description`) }}
            </p>

            <p class="muted mt-auto mb-4 text-sm">
              {{ t(`boards.${board.key}.spec`) }}
            </p>

            <div class="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div class="font-display text-3xl leading-none font-black tracking-[-0.03em]">
                  {{ formatPrice(board.priceExVat) }}
                  <span class="ml-1.5 font-sans text-sm font-semibold tracking-normal">{{
                    t('boards.exclVat')
                  }}</span>
                </div>
              </div>
              <button v-if="!SALES_OPEN" class="btn btn-primary font-semibold!" type="button" disabled>
                {{ t('common.comingSoon') }}
              </button>
              <a
                v-else
                class="btn btn-primary font-semibold!"
                :href="buyHref(board)"
                :rel="keycapFor(board).stripeLink ? 'noopener' : undefined"
              >
                {{ t('boards.buy', { name: board.name }) }}
              </a>
            </div>
          </div>
        </article>
      </div>

      <div
        class="mt-6 flex flex-col gap-4 bg-base-200 p-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <p class="font-semibold">{{ t('boards.several') }}</p>
        <div class="flex flex-wrap gap-3">
          <a href="#quote" class="btn btn-neutral font-semibold!">{{ t('boards.requestQuote') }}</a>
        </div>
      </div>

      <ul
        class="mt-10 grid grid-cols-1 border-t border-base-300 text-[15px] leading-6 font-medium lg:grid-cols-5 lg:gap-x-8 lg:pt-4"
      >
        <li
          v-for="item in trust"
          :key="item"
          class="border-b border-base-300 py-3 text-balance lg:border-0 lg:py-0"
        >
          {{ t(`trust.${item}`) }}
        </li>
      </ul>
    </div>
  </section>
</template>
