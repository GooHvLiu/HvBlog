<template>
  <div ref="wrapper" class="site-menu">
    <button
      ref="toggleRef"
      class="menu-toggle"
      :class="{ 'is-open': isOpen }"
      type="button"
      :aria-label="t('nav.menu')"
      :aria-expanded="isOpen"
      @click="toggle"
    >
      <span class="ham-box">
        <span class="ham-box-inner" />
      </span>
    </button>

    <aside
      ref="panel"
      class="mobile-panel"
      :class="{ 'is-open': isOpen }"
      :aria-hidden="!isOpen"
      :tabindex="isOpen ? 1 : -1"
    >
      <nav>
        <ol>
          <li v-for="link in links" :key="link.label">
            <RouterLink
              :to="link.to"
              :class="{ 'is-active': link.anchor === activeAnchor }"
              :aria-current="link.anchor === activeAnchor ? 'location' : undefined"
              @click="close"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ol>

        <ThemeSwitcher class="menu-theme" />

        <a
          v-if="resumeUrl"
          class="resume-link"
          :href="resumeUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ t('nav.resume') }}
        </a>
      </nav>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'
import ThemeSwitcher from '@/components/ThemeSwitcher.vue'
import { resumeUrl } from '@/config/site'
import { useActiveAnchor } from '@/composables/useActiveAnchor'
import { useNavLinks } from '@/composables/useNavLinks'

const { t } = useI18n()
const { links } = useNavLinks()
const { activeAnchor } = useActiveAnchor()
const route = useRoute()

const wrapper = ref<HTMLDivElement | null>(null)
const toggleRef = ref<HTMLButtonElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const isOpen = ref(false)

function syncBody(): void {
  document.body.classList.toggle('blur', isOpen.value)
}

function toggle(): void {
  isOpen.value = !isOpen.value
  syncBody()
}

function close(): void {
  if (!isOpen.value) return
  isOpen.value = false
  syncBody()
}

function focusableItems(): HTMLElement[] {
  const nodes = panel.value?.querySelectorAll<HTMLElement>('a, button') ?? []
  return [toggleRef.value, ...Array.from(nodes)].filter((item): item is HTMLElement =>
    Boolean(item),
  )
}

function onKeyDown(event: KeyboardEvent): void {
  if (!isOpen.value) return

  if (event.key === 'Escape' || event.key === 'Esc') {
    close()
    return
  }

  if (event.key !== 'Tab') return

  const items = focusableItems()
  if (items.length === 0) return
  if (items.length === 1) {
    event.preventDefault()
    return
  }

  const first = items[0]
  const last = items[items.length - 1]

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

function onPointerDown(event: PointerEvent): void {
  if (!isOpen.value) return

  const target = event.target
  if (target instanceof Node && wrapper.value && !wrapper.value.contains(target)) {
    close()
  }
}

function onResize(): void {
  if (window.innerWidth > 768) close()
}

watch(() => route.fullPath, close)

onMounted(() => {
  document.addEventListener('keydown', onKeyDown)
  document.addEventListener('pointerdown', onPointerDown)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeyDown)
  document.removeEventListener('pointerdown', onPointerDown)
  window.removeEventListener('resize', onResize)
  document.body.classList.remove('blur')
})
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixins.scss' as *;

.site-menu {
  display: none;

  @include below(768px) {
    display: block;
  }
}

.menu-toggle {
  display: none;

  @include below(768px) {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    z-index: 10;
    margin-right: -0.9375rem;
    padding: 0.9375rem;
    border: 0;
    background-color: transparent;
    color: inherit;
    text-transform: none;
    transition-timing-function: linear;
    transition-duration: 0.15s;
    transition-property: opacity, filter;
  }

  .ham-box {
    display: inline-block;
    position: relative;
    width: var(--hamburger-width);
    height: 1.5rem;
  }

  .ham-box-inner {
    position: absolute;
    top: 50%;
    right: 0;
    width: var(--hamburger-width);
    height: 0.125rem;
    border-radius: var(--border-radius);
    background-color: var(--green);
    transition: transform 0.22s cubic-bezier(0.55, 0.055, 0.675, 0.19) 0s;

    &::before,
    &::after {
      content: '';
      display: block;
      position: absolute;
      left: auto;
      right: 0;
      width: var(--hamburger-width);
      height: 0.125rem;
      border-radius: var(--border-radius);
      background-color: var(--green);
      transition-timing-function: ease;
      transition-duration: 0.15s;
      transition-property: transform;
    }

    &::before {
      width: 120%;
      top: -0.625rem;
      opacity: 1;
      transition: var(--ham-before);
    }

    &::after {
      width: 80%;
      bottom: -0.625rem;
      transform: rotate(0deg);
      transition: var(--ham-after);
    }
  }

  &.is-open .ham-box-inner {
    transform: rotate(225deg);
    transition-delay: 0.12s;
    transition-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);

    &::before {
      width: 100%;
      top: 0;
      opacity: 0;
      transition: var(--ham-before-active);
    }

    &::after {
      width: 100%;
      bottom: 0;
      transform: rotate(-90deg);
      transition: var(--ham-after-active);
    }
  }
}

.mobile-panel {
  display: none;

  @include below(768px) {
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed;
    top: 0;
    bottom: 0;
    right: 0;
    padding: 3.125rem 0.625rem;
    width: min(75vw, 25rem);
    height: 100vh;
    outline: 0;
    background-color: var(--light-navy);
    box-shadow: -0.625rem 0 1.875rem -0.9375rem var(--navy-shadow);
    z-index: 9;
    transform: translateX(100vw);
    visibility: hidden;
    transition: var(--transition);

    &.is-open {
      transform: translateX(0);
      visibility: visible;
    }
  }

  nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-direction: column;
    width: 100%;
    color: var(--lightest-slate);
    font-family: var(--font-mono);
    text-align: center;
  }

  ol {
    padding: 0;
    margin: 0;
    list-style: none;
    width: 100%;
    counter-reset: item 0;

    li {
      position: relative;
      margin: 0 auto 1.25rem;
      counter-increment: item 1;
      font-size: clamp(var(--fz-sm), 4vw, var(--fz-lg));

      @include below(600px) {
        margin: 0 auto 0.625rem;
      }

      &::before {
        content: '0' counter(item) '.';
        display: block;
        margin-bottom: 0.3125rem;
        color: var(--green);
        font-size: var(--fz-sm);
      }
    }

    a {
      @include link;

      width: 100%;
      padding: 0.1875rem 1.25rem 1.25rem;

      &.is-active {
        color: var(--green);
      }
    }
  }

  .menu-theme {
    margin-top: 0.625rem;
    width: max-content;
  }

  .resume-link {
    @include big-button;

    padding: 1.125rem 3.125rem;
    margin: 10% auto 0;
    width: max-content;
  }
}
</style>
