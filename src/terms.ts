import { createApp } from 'vue'
import '@fontsource/manrope/800.css'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/600.css'
import './style.css'
import TermsPage from './TermsPage.vue'
import { i18n } from './i18n'

createApp(TermsPage).use(i18n).mount('#app')
