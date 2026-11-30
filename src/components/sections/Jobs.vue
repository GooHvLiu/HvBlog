<template>
  <section id="jobs" ref="revealTarget" class="jobs reveal">
    <h2 class="numbered-heading">{{ t('jobs.heading') }}</h2>
    <div class="inner">
      <div
        class="tab-list"
        role="tablist"
        :aria-label="t('jobs.tablistLabel')"
        @keydown="onTabListKeydown"
      >
        <button
          v-for="(job, index) in jobs"
          :id="`tab-${index}`"
          :key="job.company"
          :ref="(element) => setTabRef(element, index)"
          class="tab-button"
          :class="{ 'is-active': activeTabId === index }"
          role="tab"
          :aria-selected="activeTabId === index"
          :aria-controls="`panel-${index}`"
          :tabindex="activeTabId === index ? 0 : -1"
          @click="activeTabId = index"
        >
          <span>{{ job.company }}</span>
        </button>

        <div class="tab-highlight" :style="highlightStyle" aria-hidden="true" />
      </div>
      <div class="tab-panels">
        <Transition name="fade" mode="out-in">
          <div
            v-if="activeJob"
            :id="`panel-${activeTabId}`"
            :key="activeTabId"
            class="tab-panel"
            role="tabpanel"
            :aria-labelledby="`tab-${activeTabId}`"
            tabindex="0"
          >
            <h3>
              <span>{{ activeJob.title }}</span>
              <span class="company">
                &nbsp;@&nbsp;
                <a
                  v-if="activeJob.url && activeJob.url !== '#'"
                  :href="activeJob.url"
                  class="inline-link"
                >
                  {{ activeJob.company }}
                </a>
                <span v-else>{{ activeJob.company }}</span>
              </span>
            </h3>

            <p class="range">{{ activeJob.range }}</p>

            <div v-html="activeJob.html" />
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { homeContent } from '@/content/home'
import { useReveal } from '@/composables/useReveal'

const { t } = useI18n()
const jobs = homeContent.jobs
const activeTabId = ref(0)
const revealTarget = ref<HTMLElement | null>(null)
const tabRefs = ref<HTMLButtonElement[]>([])

useReveal(revealTarget)

const activeJob = computed(() => jobs[activeTabId.value])
const highlightStyle = computed(() => `--active-tab: ${activeTabId.value}`)

function setTabRef(element: unknown, index: number): void {
  if (element instanceof HTMLButtonElement) {
    tabRefs.value[index] = element
  }
}

function focusTab(step: number): void {
  const focusedIndex = tabRefs.value.findIndex((tab) => tab === document.activeElement)
  const baseIndex = focusedIndex === -1 ? activeTabId.value : focusedIndex
  const nextIndex = (baseIndex + step + jobs.length) % jobs.length

  tabRefs.value[nextIndex]?.focus()
}

function onTabListKeydown(event: KeyboardEvent): void {
  if (event.key === 'ArrowUp') {
    event.preventDefault()
    focusTab(-1)
  }

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    focusTab(1)
  }
}
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixins.scss' as *;

.jobs {
  max-width: 43.75rem;

  .inner {
    display: flex;

    @include below(600px) {
      display: block;
    }

    @media (width >= 700px) {
      min-height: 21.25rem;
    }
  }

  .tab-list {
    position: relative;
    z-index: 3;
    width: max-content;
    padding: 0;
    margin: 0;
    list-style: none;

    @include below(600px) {
      display: flex;
      overflow-x: auto;
      width: calc(100% + 6.25rem);
      padding-left: 3.125rem;
      margin-left: -3.125rem;
      margin-bottom: 1.875rem;
    }

    @include below(480px) {
      width: calc(100% + 3.125rem);
      padding-left: 1.5625rem;
      margin-left: -1.5625rem;
    }
  }

  .tab-button {
    @include link;

    display: flex;
    align-items: center;
    width: 100%;
    height: var(--tab-height);
    padding: 0 1.25rem 0.125rem;
    border-left: 0.125rem solid var(--lightest-navy);
    background-color: transparent;
    color: var(--slate);
    font-family: var(--font-mono);
    font-size: var(--fz-xs);
    text-align: left;
    white-space: nowrap;

    &.is-active {
      color: var(--green);
    }

    &:hover,
    &:focus-visible {
      background-color: var(--light-navy);
      outline: 0;
    }

    @include below(768px) {
      padding: 0 0.9375rem 0.125rem;
    }

    @include below(600px) {
      @include flex-center;

      min-width: 7.5rem;
      padding: 0 0.9375rem;
      border-left: 0;
      border-bottom: 0.125rem solid var(--lightest-navy);
      text-align: center;
    }
  }

  .tab-highlight {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 10;
    width: 0.125rem;
    height: var(--tab-height);
    border-radius: var(--border-radius);
    background: var(--green);
    transform: translateY(calc(var(--active-tab) * var(--tab-height)));
    transition: transform 0.25s var(--easing);
    transition-delay: 0.1s;
    pointer-events: none;

    @include below(600px) {
      top: auto;
      bottom: 0;
      width: 100%;
      max-width: var(--tab-width);
      height: 0.125rem;
      margin-left: 3.125rem;
      transform: translateX(calc(var(--active-tab) * var(--tab-width)));
    }

    @include below(480px) {
      margin-left: 1.5625rem;
    }
  }

  .tab-panels {
    position: relative;
    width: 100%;
    margin-left: 1.25rem;

    @include below(600px) {
      margin-left: 0;
    }
  }

  .tab-panel {
    width: 100%;
    height: auto;
    padding: 0.625rem 0.3125rem;

    ul {
      @include fancy-list;
    }

    h3 {
      margin-bottom: 0.125rem;
      font-size: var(--fz-xxl);
      font-weight: 500;
      line-height: 1.3;

      .company {
        color: var(--green);
      }
    }

    .range {
      margin-bottom: 1.5625rem;
      color: var(--light-slate);
      font-family: var(--font-mono);
      font-size: var(--fz-xs);
    }
  }
}

:deep(li) {
  font-size: var(--fz-md);
  line-height: 2rem;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 300ms var(--easing);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
