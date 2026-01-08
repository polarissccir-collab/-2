export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: [
    '@nuxt/ui',
    '@pinia/nuxt',
    ['@pinia/nuxt', { autoImports: ['defineStore', 'acceptHMRUpdate'] }],
    ['vue-i18n/nuxt', { experimentalLegacyMode: true }]
  ],
  plugins: ['~/plugins/chart.js', '~/plugins/toast.js'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'وب اپلیکیشن',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'وب اپلیکیشن مدرن با Vue.js و Nuxt' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },
  runtimeConfig: {
    public: {
      apiBase: 'https://jsonplaceholder.typicode.com'
    }
  },
  i18n: {
    strategy: 'no_prefix',
    locales: [
      {
        code: 'fa',
        iso: 'fa-IR',
        name: 'فارسی',
        file: 'fa.ts'
      },
      {
        code: 'en',
        iso: 'en-US',
        name: 'English',
        file: 'en.ts'
      }
    ],
    defaultLocale: 'fa',
    vueI18n: './i18n.config.ts'
  }
})