<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

// Informational cookie notice, bottom left. Dismissal is remembered in localStorage.
const STORAGE_KEY = 'cookie-notice'

const { t } = useI18n()

function wasDismissed(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'ok'
  } catch {
    return false // storage blocked: show the notice, dismissal lasts for this page view
  }
}

const visible = ref(!wasDismissed())

function dismiss() {
  visible.value = false
  try {
    window.localStorage.setItem(STORAGE_KEY, 'ok')
  } catch {
    // ignore
  }
}
</script>

<template>
  <div
    v-if="visible"
    role="region"
    :aria-label="t('cookies.label')"
    class="fixed bottom-4 left-4 z-50 max-w-[calc(100vw-2rem)] border-2 border-base-content bg-base-100 p-4 text-sm sm:max-w-sm"
  >
    <p>
      {{ t('cookies.text') }}
      <a class="link" href="/privacy/">{{ t('cookies.more') }}</a>
    </p>
    <button type="button" class="btn btn-primary btn-sm mt-3" @click="dismiss">
      {{ t('cookies.ok') }}
    </button>
  </div>
</template>
