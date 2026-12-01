<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  email: '',
  company: '',
  vat: '',
  address: '',
  board: 'Dilemma Trackball',
  layout: 'QWERTY',
  notes: '',
})

const status = ref('')

const labelClass = 'mb-3.5 block text-[15px] font-semibold'
const fieldClass =
  'mt-1.5 block w-full border-2 border-base-content bg-base-100 p-3 text-base text-base-content'

function submit() {
  const body = [
    'Name: ' + form.name,
    'Company: ' + form.company,
    'VAT number: ' + form.vat,
    'Billing address: ' + form.address,
    'Keyboard: ' + form.board,
    'Layout: ' + form.layout,
    'Notes: ' + form.notes,
    'Reply to: ' + form.email,
  ].join('\n')
  window.location.href =
    'mailto:support@bastardkb.com?subject=' +
    encodeURIComponent('DigitErgo quote request, ' + form.company) +
    '&body=' +
    encodeURIComponent(body)
  status.value =
    'Your email app should open with the request filled in. If it doesn\u2019t, send the details to support@bastardkb.com.'
}
</script>

<template>
  <section id="quote" class="py-[52px]">
    <div class="mx-auto max-w-[960px] px-5">
      <h2 class="mb-3.5 text-[clamp(26px,5vw,38px)] leading-[1.08] font-black tracking-[-0.025em]">
        Request a quote or invoice
      </h2>
      <p class="mb-3.5 max-w-[62ch] text-base-content/60">
        We reply within one working day with a quote or a pro forma invoice.
      </p>

      <div id="talk" class="mt-[18px] mb-2 max-w-[560px] border-2 border-base-content p-4">
        <p class="mb-3">
          <strong>Prefer to talk it through?</strong> Not sure which board fits, or ordering for a
          team? Email us and a real person replies.
        </p>
        <a
          class="btn btn-outline"
          href="mailto:support@bastardkb.com?subject=Question%20about%20DigitErgo"
          >Talk to us</a
        >
      </div>

      <form class="mt-[18px] max-w-[560px]" @submit.prevent="submit">
        <div class="grid grid-cols-1 gap-x-3.5 sm:grid-cols-2">
          <label :class="labelClass">
            Your name
            <input v-model="form.name" :class="fieldClass" name="name" required autocomplete="name" />
          </label>
          <label :class="labelClass">
            Email
            <input
              v-model="form.email"
              :class="fieldClass"
              name="email"
              type="email"
              required
              autocomplete="email"
            />
          </label>
        </div>
        <div class="grid grid-cols-1 gap-x-3.5 sm:grid-cols-2">
          <label :class="labelClass">
            Company
            <input
              v-model="form.company"
              :class="fieldClass"
              name="company"
              required
              autocomplete="organization"
            />
          </label>
          <label :class="labelClass">
            VAT number
            <input v-model="form.vat" :class="fieldClass" name="vat" />
          </label>
        </div>
        <label :class="labelClass">
          Billing address
          <textarea v-model="form.address" :class="fieldClass" name="address" rows="3"></textarea>
        </label>
        <div class="grid grid-cols-1 gap-x-3.5 sm:grid-cols-2">
          <label :class="labelClass">
            Keyboard
            <select v-model="form.board" :class="fieldClass" name="board" id="board">
              <option>Dilemma Trackball</option>
              <option>Charybdis</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <label :class="labelClass">
            Layout
            <select v-model="form.layout" :class="fieldClass" name="layout">
              <option>QWERTY</option>
              <option>AZERTY</option>
              <option>QWERTZ</option>
              <option>Dvorak</option>
              <option>Colemak</option>
            </select>
          </label>
        </div>
        <label :class="labelClass">
          Anything else (quantity, questions)
          <textarea v-model="form.notes" :class="fieldClass" name="notes" rows="3"></textarea>
        </label>
        <button class="btn btn-neutral" type="submit">Prepare my request</button>
        <div class="mt-3.5 font-semibold" role="status">{{ status }}</div>
      </form>
    </div>
  </section>
</template>
