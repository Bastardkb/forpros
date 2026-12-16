<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { details } from '../content'

const { t } = useI18n()
</script>

<template>
  <section id="manager" class="bg-neutral py-14 text-neutral-content">
    <div class="wrap">
      <h2 class="h-section mb-8 max-w-[22ch]">{{ t('details.title') }}</h2>
      <dl class="border-t border-neutral-content/30">
        <div
          v-for="p in details"
          :key="p"
          class="grid grid-cols-1 gap-1 border-b border-neutral-content/20 py-4 md:grid-cols-[220px_1fr] md:gap-6"
        >
          <dt class="font-semibold">{{ t(`details.items.${p}.title`) }}</dt>
          <dd class="text-neutral-content/75">{{ t(`details.items.${p}.text`) }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
