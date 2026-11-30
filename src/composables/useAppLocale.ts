import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { DEFAULT_LOCALE, localeMeta, type AppLocale } from '@/config/locale'
import { allRouteDefinitions } from '@/router/routes'
import { joinPath } from '@/utils/path'

/** 当前路由对应的语言 */
export function useAppLocale() {
  const route = useRoute()
  const locale = computed<AppLocale>(() => route.meta.locale ?? DEFAULT_LOCALE)
  const { pathFor } = useLocalePath()

  return { locale, pathFor }
}

/** 生成带语言前缀的站内路径，所有链接都从这里取 */
export function useLocalePath() {
  const route = useRoute()
  const locale = computed<AppLocale>(() => route.meta.locale ?? DEFAULT_LOCALE)

  function pathFor(
    routeKey: string,
    targetLocale: AppLocale = locale.value,
    params?: Record<string, string>,
  ): string {
    const definition = allRouteDefinitions.find((item) => item.key === routeKey)
    let path = definition?.path ?? '/'

    if (params) {
      for (const [key, value] of Object.entries(params)) {
        path = path.replace(`:${key}`, value)
      }
    }

    return joinPath(localeMeta[targetLocale].prefix, path)
  }

  return { locale, pathFor }
}
