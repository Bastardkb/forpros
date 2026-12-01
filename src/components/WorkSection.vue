<script setup lang="ts">
const reasons = [
  {
    title: 'Who you buy from',
    text: 'Quentin Lebastard / Ergodigit, Dordrecht, The Netherlands. KvK 78642329.',
  },
  {
    title: 'Quote or pro forma first',
    text: 'Send us the request and you get a quote or pro forma invoice within one working day, ready to attach to an approval.',
  },
  {
    title: 'Proper invoices',
    text: 'Invoiced with your company name, billing address and VAT number. VAT is handled for your country, so please include your VAT number in the request.',
  },
  { title: 'Payment', text: 'Pay by credit card or bank transfer.' },
  { title: 'Delivery', text: 'About 2 weeks. We ship internationally.' },
  { title: 'Returns and warranty', text: '30 days to return it, and a 3-year warranty.' },
  {
    title: 'Ordering for a team',
    text: 'Mention the number of keyboards in the request and we will quote the whole order.',
  },
]
</script>

<template>
  <section id="work" class="bg-base-200 py-[52px]">
    <div class="mx-auto max-w-[960px] px-5">
      <h2 class="mb-3.5 text-[clamp(26px,5vw,38px)] leading-[1.08] font-black tracking-[-0.025em]">
        Buying for work
      </h2>
      <p class="mb-3.5 max-w-[62ch] text-base-content/60">
        Everything you need to approve and book the purchase.
      </p>
      <div class="mt-[18px] border-t-2 border-base-content">
        <div
          v-for="reason in reasons"
          :key="reason.title"
          class="grid grid-cols-1 gap-1 border-b border-base-300 py-[18px] md:grid-cols-[240px_1fr] md:gap-6"
        >
          <h3 class="text-lg leading-[1.08] font-black tracking-[-0.025em]">{{ reason.title }}</h3>
          <p class="text-base-content/60">{{ reason.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
