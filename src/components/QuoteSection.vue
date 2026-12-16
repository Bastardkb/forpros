<script setup lang="ts">
import { reactive, ref } from 'vue'
import { countries, QUOTE_ENDPOINT, SALES_EMAIL } from '../content'

const form = reactive({
  name: '',
  email: '',
  company: '',
  phone: '',
  country: '',
  keyboard: 'Charybdis',
  quantity: '1',
  notes: '',
  website: '', // honeypot: bots fill it, people never see it
})

const status = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')

async function submit() {
  if (form.website) {
    status.value = 'sent'
    return
  }
  if (!QUOTE_ENDPOINT) {
    status.value = 'error'
    return
  }
  status.value = 'sending'
  try {
    const { website: _honeypot, ...data } = form
    const res = await fetch(QUOTE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, _subject: `Quote request: ${data.quantity} × ${data.keyboard}` }),
    })
    status.value = res.ok ? 'sent' : 'error'
  } catch {
    status.value = 'error'
  }
}

const label = 'mb-1 block text-sm font-semibold'
const field = 'input w-full'
</script>

<template>
  <section id="quote" class="border-t-2 border-base-content bg-base-200 py-14">
    <div class="wrap grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.6fr] md:gap-10">
      <div>
        <h2 class="h-section mb-3">Request a quote.</h2>
        <p class="muted mb-3">
          For several keyboards or custom options. We reply within 2 days with a quote and a payment
          link. Pay by card or bank transfer, and the invoice is made for you.
        </p>
        <p class="muted text-[15px]">
          Or email
          <a class="link font-semibold text-base-content" :href="`mailto:${SALES_EMAIL}`">{{
            SALES_EMAIL
          }}</a
          >.
        </p>
      </div>

      <div
        v-if="status === 'sent'"
        class="border-2 border-primary bg-base-100 p-6"
        role="status"
        aria-live="polite"
      >
        <h3 class="h-item mb-2 text-primary">Thanks, we have your request.</h3>
        <p class="muted">
          We will send your quote to {{ form.email }} within 2 days. Questions in the meantime?
          Write to {{ SALES_EMAIL }}.
        </p>
      </div>

      <form v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2" @submit.prevent="submit">
        <div>
          <label :class="label" for="q-name">Full name</label>
          <input id="q-name" v-model="form.name" :class="field" required autocomplete="name" />
        </div>
        <div>
          <label :class="label" for="q-email">Email</label>
          <input
            id="q-email"
            v-model="form.email"
            :class="field"
            type="email"
            required
            autocomplete="email"
          />
        </div>
        <div>
          <label :class="label" for="q-company">
            Company <span class="muted font-normal">(optional)</span>
          </label>
          <input
            id="q-company"
            v-model="form.company"
            :class="field"
            autocomplete="organization"
          />
        </div>
        <div>
          <label :class="label" for="q-country">Country</label>
          <select id="q-country" v-model="form.country" class="select w-full" required>
            <option value="" disabled>Choose…</option>
            <option v-for="c in countries" :key="c">{{ c }}</option>
          </select>
        </div>
        <div>
          <label :class="label" for="q-keyboard">Keyboard</label>
          <select id="q-keyboard" v-model="form.keyboard" class="select w-full">
            <option>Charybdis</option>
            <option>Dilemma Max</option>
            <option>Both</option>
          </select>
        </div>
        <div>
          <label :class="label" for="q-qty">Quantity</label>
          <select id="q-qty" v-model="form.quantity" class="select w-full">
            <option v-for="q in ['1', '2', '3', '4', '5 or more']" :key="q">{{ q }}</option>
          </select>
        </div>
        <div class="sm:col-span-2">
          <label :class="label" for="q-phone">
            Phone <span class="muted font-normal">(optional)</span>
          </label>
          <input id="q-phone" v-model="form.phone" :class="field" type="tel" autocomplete="tel" />
        </div>
        <div class="sm:col-span-2">
          <label :class="label" for="q-notes">Notes</label>
          <textarea
            id="q-notes"
            v-model="form.notes"
            class="textarea w-full"
            rows="4"
            placeholder="Custom options, layouts, delivery address or deadline"
          ></textarea>
        </div>
        <div class="hidden" aria-hidden="true">
          <label for="q-website">Website</label>
          <input id="q-website" v-model="form.website" tabindex="-1" autocomplete="off" />
        </div>
        <div class="sm:col-span-2">
          <button class="btn btn-primary" type="submit" :disabled="status === 'sending'">
            {{ status === 'sending' ? 'Sending…' : 'Send request' }}
          </button>
          <p v-if="status === 'error'" class="mt-3 text-sm text-error" role="alert">
            Your request could not be sent. Please email it to {{ SALES_EMAIL }}.
          </p>
        </div>
      </form>
    </div>
  </section>
</template>
