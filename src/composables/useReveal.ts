import { onBeforeUnmount, onMounted, type Ref } from 'vue'

export function useReveal(target: Ref<HTMLElement | null>, delay = 0): void {
  let observer: IntersectionObserver | null = null

  function show(element: HTMLElement): void {
    element.style.transitionDelay = `${delay}ms`
    element.classList.add('is-revealed')
  }

  onMounted(() => {
    const element = target.value
    if (!element) return

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      show(element)
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        show(element)
        observer?.disconnect()
      },
      { threshold: 0.25 },
    )

    observer.observe(element)
  })

  onBeforeUnmount(() => observer?.disconnect())
}
