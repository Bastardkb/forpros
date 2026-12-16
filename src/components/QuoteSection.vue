<script setup lang="ts">
const body = [
  'Hi Quentin,',
  'We would like to request a quote for a keyboard.',
  '',
  'Name: ',
  'Email: ',
  'Our Company: ',
  'Our VAT number: ',
  'Billing address: ',
  'Keyboard (select from Charybdis or Dilemma MAX): ',
  'Switches (select from tactile or linear): ',
  'Additional notes: ',
  '',
  'Regards,',
].join('\n')

const mailto =
  'mailto:support@bastardkb.com?subject=' +
  encodeURIComponent('Quote request') +
  '&body=' +
  encodeURIComponent(body)
</script>

<template>
  <section id="quote" class="py-[52px]">
    <div class="mx-auto max-w-[960px] px-5">
      <h2 class="mb-3.5 text-[clamp(26px,5vw,38px)] leading-[1.08] font-black tracking-[-0.025em]">
        Request a quote or invoice
      </h2>
      <p class="mb-3.5 max-w-[62ch] text-base-content/60">
        Contact us for a quote.
      </p>

      <a class="btn btn-neutral mt-[18px]" :href="mailto">Request a quote</a>
    </div>
  </section>
</template>
