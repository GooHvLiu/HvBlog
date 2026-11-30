import { readonly, ref } from 'vue'
import {
  APP_THEMES,
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  resolveTheme,
  type AppThemeId,
} from '@/config/theme'

/** 过渡只在这一小段时间存在，见 themes.scss 里的同名类 */
const SWITCHING_CLASS = 'is-theme-switching'
const SWITCHING_MS = 260

// 主题是全局状态，模块内单例即可，多个切换入口共用同一份值
const activeTheme = ref<AppThemeId>(DEFAULT_THEME)
let switchingTimer: number | undefined

function applyTheme(id: AppThemeId, animate = false): void {
  if (typeof document === 'undefined') return

  const root = document.documentElement

  if (animate) {
    // 先挂过渡再改色，中间读一次布局让浏览器把「改之前」的样式落定，
    // 否则同一帧里加类名又换变量，过渡不会触发。
    root.classList.add(SWITCHING_CLASS)
    void root.offsetWidth
    window.clearTimeout(switchingTimer)
    switchingTimer = window.setTimeout(() => root.classList.remove(SWITCHING_CLASS), SWITCHING_MS)
  }

  root.dataset.theme = id
}

function persistTheme(id: AppThemeId): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, id)
  } catch {
    // 存不下就只在本次会话生效
  }
}

/** 客户端启动时读取上次的选择，预渲染阶段不做任何事 */
export function initTheme(): void {
  if (typeof document === 'undefined') return

  let stored: string | null

  try {
    stored = window.localStorage.getItem(THEME_STORAGE_KEY)
  } catch {
    // 隐私模式下读不到存储，退回默认主题
    stored = null
  }

  const initial = resolveTheme(stored)
  activeTheme.value = initial
  applyTheme(initial)

  // 读到的是改名前的值，顺手换成新的，下次就不用再兜底
  if (stored !== null && stored !== initial) persistTheme(initial)
}

export function useTheme() {
  function setTheme(id: AppThemeId): void {
    if (activeTheme.value === id) return

    activeTheme.value = id
    applyTheme(id, true)
    persistTheme(id)
  }

  return { themes: APP_THEMES, activeTheme: readonly(activeTheme), setTheme }
}
