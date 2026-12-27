<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { boards, comparisonRows } from '../content'
import { useFormatPrice } from '../i18n'

const { t } = useI18n()
const formatPrice = useFormatPrice()
</script>

<template>
  <section id="compare" class="border-t border-base-content/20 bg-base-200 py-14">
    <div class="wrap">
      <h2 class="h-section mb-8">{{ t('compare.title') }}</h2>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[480px] border-collapse text-left text-[15px]">
          <thead>
            <tr class="border-b-2 border-base-content">
              <th scope="col" class="w-[28%] py-3 pr-4">
                <span class="sr-only">{{ t('compare.feature') }}</span>
              </th>
              <th v-for="board in boards" :key="board.id" scope="col" class="h-item py-3 pr-4">
                {{ board.name }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in comparisonRows" :key="row" class="border-b border-base-300">
              <th scope="row" class="py-3 pr-4 font-semibold">
                {{ t(`compare.rows.${row}.label`) }}
              </th>
              <td v-for="board in boards" :key="board.id" class="py-3 pr-4 text-base-content/85">
                {{ t(`compare.rows.${row}.${board.key}`) }}
              </td>
            </tr>
            <tr class="border-b-2 border-base-content">
              <th scope="row" class="py-3 pr-4 font-semibold">{{ t('compare.price') }}</th>
              <td v-for="board in boards" :key="board.id" class="py-3 pr-4">
                <span class="font-semibold">{{ formatPrice(board.priceExVat) }}</span>
                <span class="muted ml-1">{{ t('boards.exclVat') }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <a class="link mt-6 inline-block font-semibold" href="/features/"
        >{{ t('compare.allFeatures') }} →</a
      >
    </div>
  </section>
</template>
