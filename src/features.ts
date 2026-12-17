import { createApp } from 'vue'
import '@fontsource/manrope/800.css'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/600.css'
import './style.css'
import FeaturesPage from './FeaturesPage.vue'
import { i18n } from './i18n'

createApp(FeaturesPage).use(i18n).mount('#app')
