<template>
  <header class="site-header" :class="{ 'is-scrolled': !scrolledToTop }">
    <nav class="site-nav">
      <div class="nav-links">
        <ol>
          <li v-for="link in links" :key="link.label">
            <RouterLink
              :to="link.to"
              :class="{ 'is-active': link.anchor === activeAnchor }"
              :aria-current="link.anchor === activeAnchor ? 'location' : undefined"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ol>

        <a
          v-if="resumeUrl"
          class="resume-button"
          :href="resumeUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ t('nav.resume') }}
        </a>

        <ThemeSwitcher class="nav-theme" />
      </div>

      <MobileMenu />
    </nav>
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import ThemeSwitcher from '@/components/ThemeSwitcher.vue'
import MobileMenu from '@/components/MobileMenu.vue'
import { resumeUrl } from '@/config/site'
import { useActiveAnchor } from '@/composables/useActiveAnchor'
import { useNavLinks } from '@/composables/useNavLinks'

const { t } = useI18n()
const { links } = useNavLinks()
const { activeAnchor } = useActiveAnchor()

const scrolledToTop = ref(true)

function handleScroll(): void {
  scrolledToTop.value = window.pageYOffset < 50
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixins.scss' as *;

.site-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: fixed;
  top: 0;
  z-index: 11;
  padding: 0 3.125rem;
  width: 100%;
  height: var(--nav-height);
  background-color: var(--navy-a85);
  backdrop-filter: blur(0.625rem);
  transition: var(--transition);

  @include below(1080px) {
    padding: 0 2.5rem;
  }

  @include below(768px) {
    padding: 0 1.5625rem;
  }

  @media (prefers-reduced-motion: no-preference) {
    &.is-scrolled {
      height: var(--nav-scroll-height);
      box-shadow: 0 0.625rem 1.875rem -0.625rem var(--navy-shadow);
    }
  }
}

.site-nav {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  position: relative;
  width: 100%;
  color: var(--lightest-slate);
  font-family: var(--font-mono);
  counter-reset: item 0;
  z-index: 12;
}

.nav-links {
  display: flex;
  align-items: center;

  @include below(768px) {
    display: none;
  }

  ol {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0;
    margin: 0;
    list-style: none;

    li {
      margin: 0 0.3125rem;
      position: relative;
      counter-increment: item 1;
      font-size: var(--fz-xs);

      a {
        padding: 0.625rem;

        &::before {
          content: '0' counter(item) '.';
          margin-right: 0.3125rem;
          color: var(--green);
          font-size: var(--fz-xxs);
          text-align: right;
        }

        &.is-active {
          color: var(--green);

          &::after {
            content: '';
            position: absolute;
            right: 0.625rem;
            bottom: 0.25rem;
            left: 0.625rem;
            height: 1px;
            background-color: var(--green);
          }
        }
      }
    }
  }

  .resume-button {
    @include small-button;

    margin-left: 0.9375rem;
    font-size: var(--fz-xs);
  }

  .nav-theme {
    margin-left: 0.625rem;
  }
}
</style>
