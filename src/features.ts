import { createApp } from 'vue'
import '@fontsource/manrope/600.css'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import './style.css'
import FeaturesPage from './FeaturesPage.vue'
import { i18n } from './i18n'

createApp(FeaturesPage).use(i18n).mount('#app')
