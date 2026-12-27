<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { details } from '../content'

const { t } = useI18n()
</script>

<template>
  <section id="manager" class="bg-neutral py-16 md:py-20 text-neutral-content">
    <div class="wrap">
      <h2 class="h-section mb-10 max-w-[22ch]">{{ t('details.title') }}</h2>
      <dl class="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="p in details"
          :key="p"
          class="border-t border-neutral-content/25 pt-4 pb-8"
        >
          <dt class="h-item mb-2">{{ t(`details.items.${p}.title`) }}</dt>
          <dd class="text-[15px] text-neutral-content/75">{{ t(`details.items.${p}.text`) }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
