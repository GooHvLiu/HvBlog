import { ViteSSG } from 'vite-ssg'
import { createI18nInstance } from '@/config/i18n'
import { localeFromPath, localeMeta, resolveLocale } from '@/config/locale'
import { initTheme } from '@/composables/useTheme'
import { createLocaleRoutes } from '@/router/routes'
import { scrollBehavior } from '@/router/scroll'
import App from './App.vue'

import '@/assets/styles/fonts.scss'
import '@/assets/styles/tokens.scss'
import '@/assets/styles/themes.scss'
import '@/assets/styles/global.scss'

export const createApp = ViteSSG(
  App,
  {
    // 路由前缀跟随构建 base，预渲染与客户端保持一致
    base: import.meta.env.BASE_URL,
    routes: createLocaleRoutes(),
    scrollBehavior,
  },
  ({ app, router, isClient, routePath }) => {
    // 预渲染会逐个语言渲染页面，词条实例必须跟着页面走
    const i18n = createI18nInstance(localeFromPath(routePath))
    app.use(i18n)

    // 路由决定语言，语言决定 html lang
    router.beforeEach((to) => {
      const locale = resolveLocale(to.meta.locale)
      i18n.global.locale.value = locale

      if (isClient) {
        document.documentElement.lang = localeMeta[locale].htmlLang
      }

      return true
    })

    if (isClient) {
      // 挂载前先定主题，避免首帧用错强调色
      initTheme()

      const registerServiceWorker = (): void => {
        import('virtual:pwa-register').then(({ registerSW }) => {
          registerSW({ immediate: true })
        })
      }

      if (document.readyState === 'complete') {
        registerServiceWorker()
      } else {
        window.addEventListener('load', registerServiceWorker, { once: true })
      }
    }
  },
)
