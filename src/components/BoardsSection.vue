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

// Without a Stripe link yet, Buy sends the visitor to the quote form instead of a dead end.
function buyHref(board: Board) {
  return keycapFor(board).stripeLink || '#quote'
}
</script>

<template>
  <section id="keyboards" class="py-14">
    <div class="wrap">
      <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
        <article
          v-for="board in boards"
          :key="board.id"
          class="flex min-w-0 flex-col border-2 border-base-content"
        >
          <img
            class="block aspect-[2/1] w-full bg-white object-cover object-right"
            :src="board.img"
            :alt="t(`boards.${board.key}.alt`)"
            loading="lazy"
          />
          <div class="flex flex-1 flex-col border-t-2 border-base-content p-5">
            <h3 class="font-display text-2xl leading-tight font-black tracking-[-0.03em]">
              {{ board.name }}
            </h3>
            <p class="mb-2 font-semibold text-primary">{{ t(`boards.${board.key}.forWho`) }}</p>
            <p class="mb-4 text-base text-base-content/85">
              {{ t(`boards.${board.key}.description`) }}
            </p>


            <p class="muted mb-4 text-sm">
              {{ t(`boards.${board.key}.spec`) }}
            </p>

            <div class="mt-auto flex flex-wrap items-end justify-between gap-3">
              <div>
                <div class="font-display text-3xl leading-none font-black tracking-[-0.03em]">
                  {{ formatPrice(board.priceExVat) }}
                  <span class="ml-1.5 font-sans text-sm font-semibold tracking-normal">{{
                    t('boards.exclVat')
                  }}</span>
                </div>
              </div>
              <button v-if="!SALES_OPEN" class="btn btn-primary" type="button" disabled>
                {{ t('common.comingSoon') }}
              </button>
              <a
                v-else
                class="btn btn-primary"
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
        class="mt-6 flex flex-col gap-4 border-2 border-base-content bg-base-200 p-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <p class="font-semibold">{{ t('boards.several') }}</p>
        <div class="flex flex-wrap gap-3">
          <button v-if="!SALES_OPEN" class="btn btn-neutral" type="button" disabled>
            {{ t('common.comingSoon') }}
          </button>
          <a v-else href="#quote" class="btn btn-neutral">{{ t('boards.requestQuote') }}</a>
        </div>
      </div>

      <ul
        class="mt-5 flex flex-wrap gap-x-6 gap-y-2 py-4 text-[15px] font-semibold"
      >
        <li v-for="item in trust" :key="item" class="flex items-center gap-2">
          <span class="h-2 w-2 shrink-0 bg-primary" aria-hidden="true"></span>
          {{ t(`trust.${item}`) }}
        </li>
      </ul>
    </div>
  </section>
</template>
