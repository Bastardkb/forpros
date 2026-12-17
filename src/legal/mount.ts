import { createApp } from 'vue'
import '@fontsource/manrope/800.css'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/600.css'
import '../style.css'
import { i18n } from '../i18n'
import LegalPage from './LegalPage.vue'
import type { LegalDocs } from './types'

export function mountLegalPage(docs: LegalDocs) {
  createApp(LegalPage, { docs }).use(i18n).mount('#app')
}
