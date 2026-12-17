<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  boards,
  countries,
  QUOTE_ENDPOINT,
  SALES_EMAIL,
  SALES_OPEN,
  type Board,
} from '../content'

const { t, locale } = useI18n()

const form = reactive({
  name: '',
  email: '',
  company: '',
  phone: '',
  country: '', // country code, see countries in content.ts
  keyboard: 'Charybdis',
  quantity: '1',
  notes: '',
  website: '', // honeypot: bots fill it, people never see it
})

// Option values are what sales receives, so they stay the same in every language.
const boardName = (id: Board['id']) => boards.find((b) => b.id === id)!.name
const keyboardOptions = [
  { value: boardName('charybdis'), label: () => boardName('charybdis') },
  { value: boardName('dilemma-max'), label: () => boardName('dilemma-max') },
  { value: 'Both', label: () => t('quote.both') },
]

const quantityOptions = [
  ...['1', '2', '3', '4'].map((q) => ({ value: q, label: () => q })),
  { value: '5 or more', label: () => t('quote.fiveOrMore') },
]

const status = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')

async function submit() {
  if (!SALES_OPEN) return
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
      body: JSON.stringify({
        ...data,
        // English country name for the sales inbox, whatever language the visitor uses.
        country: data.country ? t(`countries.${data.country}`, {}, { locale: 'en' }) : '',
        language: locale.value, // so the reply can be in the visitor's language
        _subject: `Quote request: ${data.quantity} × ${data.keyboard}`,
      }),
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
  <section id="quote" class="border-t border-base-content/20 bg-base-200 py-14">
    <div class="wrap grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.6fr] md:gap-10">
      <div>
        <h2 class="h-section mb-3">{{ t('quote.title') }}</h2>
        <p class="muted mb-3">
          {{ t('quote.intro') }}
        </p>
        <i18n-t keypath="quote.orEmail" tag="p" class="muted text-[15px]" scope="global">
          <template #email>
            <a class="link font-semibold text-base-content" :href="`mailto:${SALES_EMAIL}`">{{
              SALES_EMAIL
            }}</a>
          </template>
        </i18n-t>
      </div>

      <div
        v-if="status === 'sent'"
        class="border-2 border-primary bg-base-100 p-6"
        role="status"
        aria-live="polite"
      >
        <h3 class="h-item mb-2 text-primary">{{ t('quote.sentTitle') }}</h3>
        <p class="muted">
          {{ t('quote.sentText', { email: form.email, sales: SALES_EMAIL }) }}
        </p>
      </div>

      <form v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2" @submit.prevent="submit">
        <div>
          <label :class="label" for="q-name">{{ t('quote.name') }}</label>
          <input id="q-name" v-model="form.name" :class="field" required autocomplete="name" />
        </div>
        <div>
          <label :class="label" for="q-email">{{ t('quote.email') }}</label>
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
            {{ t('quote.company') }} <span class="muted font-normal">{{ t('quote.optional') }}</span>
          </label>
          <input
            id="q-company"
            v-model="form.company"
            :class="field"
            autocomplete="organization"
          />
        </div>
        <div>
          <label :class="label" for="q-country">{{ t('quote.country') }}</label>
          <select id="q-country" v-model="form.country" class="select w-full" required>
            <option value="" disabled>{{ t('quote.choose') }}</option>
            <option v-for="c in countries" :key="c" :value="c">{{ t(`countries.${c}`) }}</option>
          </select>
        </div>
        <div>
          <label :class="label" for="q-keyboard">{{ t('quote.keyboard') }}</label>
          <select id="q-keyboard" v-model="form.keyboard" class="select w-full">
            <option v-for="o in keyboardOptions" :key="o.value" :value="o.value">
              {{ o.label() }}
            </option>
          </select>
        </div>
        <div>
          <label :class="label" for="q-qty">{{ t('quote.quantity') }}</label>
          <select id="q-qty" v-model="form.quantity" class="select w-full">
            <option v-for="o in quantityOptions" :key="o.value" :value="o.value">
              {{ o.label() }}
            </option>
          </select>
        </div>
        <div class="sm:col-span-2">
          <label :class="label" for="q-phone">
            {{ t('quote.phone') }} <span class="muted font-normal">{{ t('quote.optional') }}</span>
          </label>
          <input id="q-phone" v-model="form.phone" :class="field" type="tel" autocomplete="tel" />
        </div>
        <div class="sm:col-span-2">
          <label :class="label" for="q-notes">{{ t('quote.notes') }}</label>
          <textarea
            id="q-notes"
            v-model="form.notes"
            class="textarea w-full"
            rows="4"
            :placeholder="t('quote.notesPlaceholder')"
          ></textarea>
        </div>
        <div class="hidden" aria-hidden="true">
          <label for="q-website">{{ t('quote.website') }}</label>
          <input id="q-website" v-model="form.website" tabindex="-1" autocomplete="off" />
        </div>
        <div class="sm:col-span-2">
          <button v-if="!SALES_OPEN" class="btn btn-primary" type="submit" disabled>
            {{ t('common.comingSoon') }}
          </button>
          <button v-else class="btn btn-primary" type="submit" :disabled="status === 'sending'">
            {{ status === 'sending' ? t('quote.sending') : t('quote.send') }}
          </button>
          <p v-if="status === 'error'" class="mt-3 text-sm text-error" role="alert">
            {{ t('quote.error', { email: SALES_EMAIL }) }}
          </p>
        </div>
      </form>
    </div>
  </section>
</template>
