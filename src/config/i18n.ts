import { createI18n } from 'vue-i18n'
import { DEFAULT_LOCALE, type AppLocale } from '@/config/locale'
import type { MessageSchema } from '@/locales/zh-CN'

/**
 * 词条文件按语言 ID 命名，构建时会自动收集 src/locales 下的全部文件。
 * 新增语言只需按同样的文件名约定放入一份词条，这里不用改。
 */
const localeFiles = import.meta.glob<{ default: MessageSchema }>('../locales/*.ts', { eager: true })

const messages = Object.fromEntries(
  Object.entries(localeFiles).map(([file, module]) => [
    file.replace(/^.*\//, '').replace(/\.ts$/, ''),
    module.default,
  ]),
) as Record<AppLocale, MessageSchema>

/**
 * 每个应用实例独享一份 i18n。
 * 预渲染会并发渲染多个语言页面，共用全局实例会互相改写 locale。
 */
export function createI18nInstance(locale: AppLocale = DEFAULT_LOCALE) {
  return createI18n({
    legacy: false,
    locale,
    fallbackLocale: DEFAULT_LOCALE,
    messages,
    // 只在开发期提示缺失词条，避免线上控制台噪音
    missingWarn: import.meta.env.DEV,
    fallbackWarn: import.meta.env.DEV,
  })
}
