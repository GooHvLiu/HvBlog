import localeConfig from './locales.json'

/**
 * 语言清单只在这里维护两处：
 * 1. locales.json 是运行期与构建脚本共用的数据源；
 * 2. 下面的字面量类型保证代码里用到的语言标识不会写错。
 * 新增语言时两处一起补齐，其余逻辑按清单自动展开。
 */
export type AppLocale = 'zh-CN'

export interface LocaleMeta {
  /** 语言选择器里展示的名称，使用该语言自己的写法 */
  label: string
  /** 写入 html lang 的值 */
  htmlLang: string
  /** Open Graph 的 og:locale 取值 */
  ogLocale: string
  /** 路由前缀，默认语言为空字符串 */
  prefix: string
}

export const APP_LOCALES = localeConfig.locales.map((item) => item.id as AppLocale)

export const DEFAULT_LOCALE = localeConfig.defaultLocale as AppLocale

const metaMap: Record<string, LocaleMeta> = {}

for (const item of localeConfig.locales) {
  metaMap[item.id] = {
    label: item.label,
    htmlLang: item.htmlLang,
    ogLocale: item.ogLocale,
    prefix: item.prefix,
  }
}

export const localeMeta = metaMap as Record<AppLocale, LocaleMeta>

export function isAppLocale(value: unknown): value is AppLocale {
  return typeof value === 'string' && (APP_LOCALES as readonly string[]).includes(value)
}

export function resolveLocale(value: unknown): AppLocale {
  return isAppLocale(value) ? value : DEFAULT_LOCALE
}

/** 按路径前缀判断语言，预渲染时用于给每个页面准备正确的词条 */
export function localeFromPath(path: string | undefined): AppLocale {
  if (!path) return DEFAULT_LOCALE

  const matched = APP_LOCALES.find((locale) => {
    const { prefix } = localeMeta[locale]
    return prefix !== '' && (path === prefix || path.startsWith(`${prefix}/`))
  })

  return matched ?? DEFAULT_LOCALE
}
