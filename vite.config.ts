import { fileURLToPath, URL } from 'node:url'
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base: the built site works both on a project page
  // (https://<user>.github.io/forpros/) and on a custom domain at the root.
  // Pages are separate HTML entries (see build.rollupOptions.input), not client-side routes.
  base: './',
  build: {
    // The landing page, the features page and the legal pages, each served at /<name>/.
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        terms: fileURLToPath(new URL('./terms/index.html', import.meta.url)),
        privacy: fileURLToPath(new URL('./privacy/index.html', import.meta.url)),
        returns: fileURLToPath(new URL('./returns/index.html', import.meta.url)),
        features: fileURLToPath(new URL('./features/index.html', import.meta.url)),
      },
    },
  },
  define: {
    // The i18n plugin below sets the __VUE_I18N_* flags but not this one.
    __INTLIFY_PROD_DEVTOOLS__: false,
  },
  plugins: [
    vue(),
    tailwindcss(),
    // Precompiles src/locales/*.json at build time, aliases vue-i18n to its runtime-only
    // build (no message compiler, no eval) and sets the vue-i18n feature flags.
    VueI18nPlugin({
      include: [fileURLToPath(new URL('./src/locales/**', import.meta.url))],
      compositionOnly: true,
      fullInstall: true,
    }),
  ],
})
