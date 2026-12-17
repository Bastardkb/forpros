<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { BRAND, company, legalLinks, SALES_EMAIL } from '../content'
import CookieBanner from './CookieBanner.vue'

const { t } = useI18n()
</script>

<template>
  <footer class="border-t-[3px] border-base-content pt-8 pb-10 text-sm">
    <div class="wrap space-y-3">
      <p>
        <strong class="font-display font-black">{{ BRAND }}</strong>
        <span class="muted ml-1">{{ t('footer.operatedBy', { operator: company.operator }) }}</span>
      </p>
      <p class="muted">
        {{
          t('footer.registration', {
            name: company.legalName,
            address: t('footer.address'),
            kvk: company.kvk,
          })
        }}<template v-if="company.vat">, {{ t('footer.vat', { vat: company.vat }) }}</template
        >.
        <a class="link" :href="`mailto:${SALES_EMAIL}`">{{ SALES_EMAIL }}</a>
      </p>
      <nav class="flex flex-wrap gap-x-5 gap-y-1">
        <a v-for="l in legalLinks" :key="l.href" class="link muted" :href="l.href">{{
          t(`footer.legal.${l.key}`)
        }}</a>
      </nav>
    </div>
    <CookieBanner />
  </footer>
</template>
