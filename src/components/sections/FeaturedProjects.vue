<template>
  <section :id="sectionId" ref="revealTarget" class="featured reveal">
    <h2 class="numbered-heading">{{ copy.heading }}</h2>

    <ul class="projects-grid">
      <li
        v-for="(project, index) in projects"
        :key="project.title"
        class="featured-project"
        :style="{ transitionDelay: `${index * 100}ms` }"
      >
        <div class="project-content">
          <div>
            <p class="project-overline">{{ copy.overline }}</p>

            <h3 class="project-title">
              <a :href="projectHref(project)">{{ project.title }}</a>
            </h3>

            <div class="project-description" v-html="project.html" />

            <ul v-if="project.tech.length" class="project-tech-list">
              <li v-for="item in project.tech" :key="item">{{ item }}</li>
            </ul>

            <div class="project-links">
              <a
                v-if="project.cta"
                :href="project.cta"
                class="cta"
                :aria-label="copy.learnMoreLabel"
                target="_blank"
                rel="noreferrer"
              >
                {{ copy.learnMore }}
              </a>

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
                v-if="project.external && !project.cta"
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
        </div>

        <div class="project-image">
          <a :href="projectHref(project)">
            <picture>
              <source
                :srcset="`${project.coverSmallAvif} ${project.coverSmallWidth}w, ${project.coverAvif} ${project.coverWidth}w`"
                sizes="(max-width: 768px) 100vw, 600px"
                type="image/avif"
              />
              <source
                :srcset="`${project.coverSmallWebp} ${project.coverSmallWidth}w, ${project.coverWebp} ${project.coverWidth}w`"
                sizes="(max-width: 768px) 100vw, 600px"
                type="image/webp"
              />
              <img
                class="img"
                :src="project.cover"
                :alt="project.title"
                :width="project.coverWidth"
                :height="project.coverHeight"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </a>
        </div>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ExternalIcon from '@/components/icons/ExternalIcon.vue'
import SocialIcon from '@/components/icons/SocialIcon.vue'
import { useReveal } from '@/composables/useReveal'
import type { HomeFeatured } from '@/content/home'

interface FeaturedCopy {
  heading: string
  overline: string
  learnMore: string
  learnMoreLabel: string
  githubLabel: string
  externalLabel: string
}

defineProps<{
  sectionId: string
  projects: HomeFeatured[]
  copy: FeaturedCopy
}>()

const revealTarget = ref<HTMLElement | null>(null)

useReveal(revealTarget)

function projectHref(project: HomeFeatured): string {
  return project.external || project.github || '#'
}
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixins.scss' as *;

.featured {
  ul.projects-grid {
    @include reset-list;
  }

  .featured-project {
    position: relative;
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 0.625rem;
    align-items: center;
    opacity: 0;
    transform: translateY(1.25rem);
    transition:
      opacity 500ms var(--easing),
      transform 500ms var(--easing);

    a {
      position: relative;
      z-index: 1;
    }

    &:not(:last-of-type) {
      margin-bottom: 6.25rem;

      @include below(768px) {
        margin-bottom: 4.375rem;
      }

      @include below(480px) {
        margin-bottom: 1.875rem;
      }
    }

    @include below(768px) {
      @include box-shadow;
    }

    &:nth-of-type(odd) {
      .project-content {
        grid-column: 7 / -1;
        text-align: right;

        @include below(1080px) {
          grid-column: 5 / -1;
        }

        @include below(768px) {
          grid-column: 1 / -1;
          padding: 2.5rem 2.5rem 1.875rem;
          text-align: left;
        }

        @include below(480px) {
          padding: 1.5625rem 1.5625rem 1.25rem;
        }
      }

      .project-tech-list {
        justify-content: flex-end;

        @include below(768px) {
          justify-content: flex-start;
        }

        li {
          margin: 0 0 0.3125rem 1.25rem;

          @include below(768px) {
            margin: 0 0.625rem 0.3125rem 0;
          }
        }
      }

      .project-links {
        justify-content: flex-end;
        margin-left: 0;
        margin-right: -0.625rem;

        @include below(768px) {
          justify-content: flex-start;
          margin-left: -0.625rem;
          margin-right: 0;
        }
      }

      .project-image {
        grid-column: 1 / 8;

        @include below(768px) {
          grid-column: 1 / -1;
        }
      }
    }
  }

  &.is-revealed {
    .featured-project {
      opacity: 1;
      transform: none;
    }
  }

  .project-content {
    position: relative;
    grid-column: 1 / 7;
    grid-row: 1 / -1;

    @include below(1080px) {
      grid-column: 1 / 9;
    }

    @include below(768px) {
      display: flex;
      flex-direction: column;
      justify-content: center;
      height: 100%;
      grid-column: 1 / -1;
      padding: 2.5rem 2.5rem 1.875rem;
      z-index: 5;
    }

    @include below(480px) {
      padding: 1.875rem 1.5625rem 1.25rem;
    }
  }

  .project-overline {
    margin: 0.625rem 0;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: var(--fz-xs);
    font-weight: 400;
  }

  .project-title {
    color: var(--lightest-slate);
    font-size: clamp(var(--fz-2xl), 5vw, var(--fz-3xl));
    margin: 0 0 1.25rem;

    @include below(768px) {
      color: var(--white);

      a {
        position: static;

        &::before {
          content: '';
          display: block;
          position: absolute;
          z-index: 0;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
        }
      }
    }
  }

  .project-description {
    @include box-shadow;

    position: relative;
    z-index: 2;
    padding: 1.5625rem;
    border-radius: var(--border-radius);
    background-color: var(--light-navy);
    color: var(--light-slate);
    font-size: var(--fz-md);
    line-height: 2rem;

    @include below(768px) {
      padding: 1.25rem 0;
      background-color: transparent;
      box-shadow: none;

      &:hover {
        box-shadow: none;
      }
    }

    a {
      @include inline-link;
    }

    strong {
      color: var(--white);
      font-weight: normal;
    }
  }

  .project-tech-list {
    display: flex;
    flex-wrap: wrap;
    position: relative;
    z-index: 2;
    margin: 1.5625rem 0 0.625rem;
    padding: 0;
    list-style: none;

    li {
      margin: 0 1.25rem 0.3125rem 0;
      color: var(--light-slate);
      font-family: var(--font-mono);
      font-size: var(--fz-xs);
      white-space: nowrap;
    }

    @include below(768px) {
      margin: 0.625rem 0;

      li {
        margin: 0 0.625rem 0.3125rem 0;
        color: var(--lightest-slate);
      }
    }
  }

  .project-links {
    display: flex;
    align-items: center;
    position: relative;
    margin-top: 0.625rem;
    margin-left: -0.625rem;
    color: var(--lightest-slate);

    a {
      @include flex-center;

      padding: 0.625rem;

      &.external {
        svg {
          width: 1.375rem;
          height: 1.375rem;
          margin-top: -0.25rem;
        }
      }

      svg {
        width: 1.25rem;
        height: 1.25rem;
      }
    }

    .cta {
      @include small-button;

      margin: 0.625rem;
    }
  }

  .project-image {
    @include box-shadow;

    grid-column: 6 / -1;
    grid-row: 1 / -1;
    position: relative;
    z-index: 1;

    @include below(768px) {
      grid-column: 1 / -1;
      height: 100%;
      opacity: 0.25;
    }

    a {
      display: block;
      position: relative;
      width: 100%;
      height: 100%;
      background-color: var(--light-navy);
      border-radius: var(--border-radius);
      overflow: hidden;

      picture {
        display: block;
      }

      &:hover,
      &:focus-visible {
        outline: 0;

        &::before {
          opacity: 0;
        }

        .img {
          transform: scale(1.02);
        }
      }

      &::before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 3;
        border-radius: var(--border-radius);
        background: var(--navy-a45);
        opacity: 1;
        pointer-events: none;
        transition: opacity 400ms var(--easing);
      }
    }

    .img {
      display: block;
      width: 100%;
      height: auto;
      border-radius: var(--border-radius);
      transition: transform 400ms var(--easing);

      @include below(768px) {
        object-fit: cover;
        width: auto;
        height: 100%;
      }
    }
  }
}
</style>
