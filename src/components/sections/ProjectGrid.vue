<template>
  <section :id="sectionId" ref="revealTarget" class="projects" :aria-labelledby="headingId">
    <h2 :id="headingId" class="projects-heading">{{ copy.heading }}</h2>

    <RouterLink class="inline-link archive-link" :to="archivePath">
      {{ copy.archive }}
    </RouterLink>

    <ul :id="gridId" class="projects-grid">
      <li
        v-for="(project, index) in visibleProjects"
        :key="project.title"
        class="project-card"
        :class="{ 'is-extra': index >= GRID_LIMIT }"
        :style="
          index >= GRID_LIMIT
            ? { animationDelay: `${(index - GRID_LIMIT) * 100}ms` }
            : { transitionDelay: `${index * 100}ms` }
        "
      >
        <div class="project-inner">
          <header>
            <div class="project-top">
              <div class="folder">
                <FolderIcon />
              </div>

              <div class="project-links">
                <a
                  v-if="project.github"
                  :href="project.github"
                  :aria-label="copy.githubLabel"
                  target="_blank"
                  rel="noreferrer"
                >
                  <SocialIcon name="GitHub" />
                </a>

                <a
                  v-if="project.external"
                  :href="project.external"
                  class="external"
                  :aria-label="copy.externalLabel"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalIcon />
                </a>
              </div>
            </div>

            <h3 class="project-title">
              <a v-if="project.external" :href="project.external" target="_blank" rel="noreferrer">
                {{ project.title }}
              </a>
              <span v-else>{{ project.title }}</span>
            </h3>

            <div class="project-description" v-html="project.html" />
          </header>

          <footer>
            <ul v-if="project.tech.length" class="project-tech-list">
              <li v-for="tech in project.tech" :key="tech">{{ tech }}</li>
            </ul>
          </footer>
        </div>
      </li>
    </ul>

    <button
      v-if="projects.length > GRID_LIMIT"
      class="more-button"
      type="button"
      :aria-expanded="showMore"
      :aria-controls="gridId"
      @click="showMore = !showMore"
    >
      {{ showMore ? copy.showLess : copy.showMore }}
    </button>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import ExternalIcon from '@/components/icons/ExternalIcon.vue'
import FolderIcon from '@/components/icons/FolderIcon.vue'
import SocialIcon from '@/components/icons/SocialIcon.vue'
import { useReveal } from '@/composables/useReveal'
import type { HomeProject } from '@/content/home'

const GRID_LIMIT = 6

interface ProjectGridCopy {
  heading: string
  archive: string
  showMore: string
  showLess: string
  githubLabel: string
  externalLabel: string
}

const props = defineProps<{
  sectionId: string
  projects: HomeProject[]
  archivePath: string
  copy: ProjectGridCopy
}>()

const headingId = computed(() => `${props.sectionId}-heading`)
const gridId = computed(() => `${props.sectionId}-grid`)
const revealTarget = ref<HTMLElement | null>(null)
const showMore = ref(false)

const visibleProjects = computed(() =>
  showMore.value ? props.projects : props.projects.slice(0, GRID_LIMIT),
)

useReveal(revealTarget)
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixins.scss' as *;

@keyframes project-enter {
  from {
    opacity: 0;
    transform: translateY(1.25rem);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

.projects {
  display: flex;
  flex-direction: column;
  align-items: center;

  .projects-heading {
    margin: 0;
    color: var(--lightest-slate);
    font-size: clamp(var(--fz-2xl), 5vw, var(--fz-heading));
    text-align: center;
    opacity: 0;
    transform: translateY(1.25rem);
    transition:
      opacity 500ms var(--easing),
      transform 500ms var(--easing);
  }

  .archive-link {
    margin-top: 0.625rem;
    font-family: var(--font-mono);
    font-size: var(--fz-sm);
    opacity: 0;
    transform: translateY(1.25rem);
    transition:
      opacity 500ms var(--easing),
      transform 500ms var(--easing);
    transition-delay: 100ms;
  }

  .projects-grid {
    @include reset-list;

    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(18.75rem, 1fr));
    gap: 0.9375rem;
    width: 100%;
    margin-top: 3.125rem;

    @include below(1080px) {
      grid-template-columns: repeat(auto-fill, minmax(15.625rem, 1fr));
    }
  }

  &.is-revealed {
    .projects-heading,
    .archive-link,
    .project-card {
      opacity: 1;
      transform: none;
    }
  }

  .project-card {
    position: relative;
    cursor: default;
    opacity: 0;
    transform: translateY(1.25rem);
    transition:
      opacity 500ms var(--easing),
      transform 500ms var(--easing);

    &.is-extra {
      animation: project-enter 500ms var(--easing) both;
    }

    @media (prefers-reduced-motion: no-preference) {
      &:hover,
      &:focus-within {
        .project-inner {
          transform: translateY(-0.4375rem);
        }
      }
    }

    a {
      position: relative;
      z-index: 1;
    }
  }

  .project-inner {
    @include box-shadow;
    @include flex-between;

    flex-direction: column;
    align-items: flex-start;
    position: relative;
    height: 100%;
    padding: 2rem 1.75rem;
    border-radius: var(--border-radius);
    background-color: var(--light-navy);
    transition: var(--transition);
    overflow: auto;

    header {
      width: 100%;
    }
  }

  .project-top {
    @include flex-between;

    margin-bottom: 2.1875rem;

    .folder {
      color: var(--green);

      svg {
        width: 2.5rem;
        height: 2.5rem;
      }
    }

    .project-links {
      display: flex;
      align-items: center;
      margin-right: -0.625rem;
      color: var(--light-slate);

      a {
        @include flex-center;

        padding: 0.3125rem 0.4375rem;

        &.external svg {
          width: 1.375rem;
          height: 1.375rem;
          margin-top: -0.25rem;
        }

        svg {
          width: 1.25rem;
          height: 1.25rem;
        }
      }
    }
  }

  .project-title {
    margin: 0 0 0.625rem;
    color: var(--lightest-slate);
    font-size: var(--fz-xxl);
    line-height: 2rem;

    a {
      position: static;

      &::before {
        content: '';
        display: block;
        position: absolute;
        z-index: 0;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
      }
    }
  }

  .project-description {
    color: var(--light-slate);
    font-size: var(--fz-md);
    line-height: 2rem;

    a {
      @include inline-link;
    }
  }

  .project-tech-list {
    display: flex;
    align-items: flex-end;
    flex-grow: 1;
    flex-wrap: wrap;
    padding: 0;
    margin: 1.25rem 0 0;
    list-style: none;

    li {
      font-family: var(--font-mono);
      font-size: var(--fz-xxs);
      line-height: 1.75;

      &:not(:last-of-type) {
        margin-right: 0.9375rem;
      }
    }
  }

  .more-button {
    @include button;

    margin: 5rem auto 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .projects-heading,
    .archive-link,
    .project-card {
      opacity: 1;
      transform: none;
      transition: none;
    }

    .project-card.is-extra {
      animation: none;
    }
  }
}
</style>
