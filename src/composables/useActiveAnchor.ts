import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navItems } from '@/config/site'

/** 首页是异步组件，渲染晚于导航挂载，找不到锚点时最多再试这么多帧 */
const MAX_RETRY = 30

/**
 * 按滚动位置推导当前所在区块，供导航高亮使用。
 * 只在首页生效；其余页面没有这些锚点，返回 null。
 */
export function useActiveAnchor() {
  const route = useRoute()
  const activeAnchor = ref<string | null>(null)
  let frame = 0
  let retry = 0

  function measure(): void {
    frame = 0

    if (route.meta.key !== 'home') {
      activeAnchor.value = null
      return
    }

    const sections = navItems.flatMap((item) => {
      const el = document.getElementById(item.anchor)
      return el ? [{ anchor: item.anchor, el }] : []
    })

    if (sections.length === 0) {
      activeAnchor.value = null
      if (retry < MAX_RETRY) {
        retry += 1
        schedule()
      }
      return
    }

    retry = 0

    const reachedBottom =
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
    if (reachedBottom) {
      activeAnchor.value = sections[sections.length - 1].anchor
      return
    }

    let current: string | null = null
    const probeOffset =
      document.querySelector<HTMLElement>('.site-header')?.getBoundingClientRect().height ?? 0

    for (const section of sections) {
      if (section.el.getBoundingClientRect().top > probeOffset) break
      current = section.anchor
    }
    activeAnchor.value = current
  }

  function schedule(): void {
    if (frame !== 0) return
    frame = window.requestAnimationFrame(measure)
  }

  onMounted(() => {
    measure()
    void nextTick(schedule)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
  })

  onBeforeUnmount(() => {
    if (frame !== 0) window.cancelAnimationFrame(frame)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
  })

  watch(
    () => route.fullPath,
    () => void nextTick(schedule),
  )

  return { activeAnchor }
}
