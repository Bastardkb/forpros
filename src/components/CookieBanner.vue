<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

// Informational cookie notice, a slim bar along the bottom. Dismissal is remembered in localStorage.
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
  <!-- Keeps the end of the footer reachable above the fixed bar. -->
  <div v-if="visible" class="h-28 md:h-12" aria-hidden="true"></div>
  <div
    v-if="visible"
    role="region"
    :aria-label="t('cookies.label')"
    class="fixed inset-x-0 bottom-0 z-50 border-t border-base-content/20 bg-base-100 py-2 text-sm"
  >
    <div class="wrap flex items-center justify-between gap-4">
      <p>
        {{ t('cookies.text') }}
        <a class="link" href="/privacy/">{{ t('cookies.more') }}</a>
      </p>
      <button type="button" class="btn btn-outline btn-sm shrink-0 border" @click="dismiss">
        {{ t('cookies.ok') }}
      </button>
    </div>
  </div>
</template>
