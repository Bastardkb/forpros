<script setup lang="ts">
import { company, legalLinks, SALES_EMAIL } from '../content'
</script>

<template>
  <footer class="border-t-[3px] border-base-content pt-8 pb-10 text-sm">
    <div class="wrap space-y-3">
      <p>
        <strong class="font-display font-black">DigitsErgo</strong>
        <span class="muted"> is operated by Bastard Keyboards.</span>
      </p>
      <p class="muted">
        {{ company.legalName }}, {{ company.address }}. KvK {{ company.kvk
        }}<template v-if="company.vat">, VAT {{ company.vat }}</template
        >.
        <a class="link" :href="`mailto:${SALES_EMAIL}`">{{ SALES_EMAIL }}</a>
      </p>
      <nav class="flex flex-wrap gap-x-5 gap-y-1">
        <a v-for="l in legalLinks" :key="l.href" class="link muted" :href="l.href">{{ l.label }}</a>
      </nav>
    </div>
  </footer>
</template>
