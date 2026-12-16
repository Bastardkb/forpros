<script setup lang="ts">
import { boards, comparison, formatPrice } from '../content'
</script>

<template>
  <section id="compare" class="border-t-2 border-base-content py-14">
    <div class="wrap">
      <h2 class="h-section mb-8">Compare the keyboards.</h2>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[480px] border-collapse text-left text-[15px]">
          <thead>
            <tr class="border-b-2 border-base-content">
              <th scope="col" class="w-[28%] py-3 pr-4">
                <span class="sr-only">Feature</span>
              </th>
              <th v-for="board in boards" :key="board.id" scope="col" class="h-item py-3 pr-4">
                {{ board.name }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in comparison" :key="row.label" class="border-b border-base-300">
              <th scope="row" class="py-3 pr-4 font-semibold">
                {{ row.label }}
              </th>
              <td v-for="board in boards" :key="board.id" class="py-3 pr-4 text-base-content/85">
                {{ row.values[board.id] }}
              </td>
            </tr>
            <tr class="border-b-2 border-base-content">
              <th scope="row" class="py-3 pr-4 font-semibold">Price</th>
              <td v-for="board in boards" :key="board.id" class="py-3 pr-4">
                <span class="font-semibold">{{ formatPrice(board.priceExVat) }}</span>
                <span class="muted"> excl. VAT</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
