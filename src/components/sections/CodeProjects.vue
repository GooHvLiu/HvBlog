<template>
  <ProjectGrid
    v-if="projects.length"
    section-id="more-code"
    :projects="projects"
    :archive-path="archivePath"
    :copy="copy"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ProjectGrid from '@/components/sections/ProjectGrid.vue'
import { useLocalePath } from '@/composables/useAppLocale'
import { homeContent } from '@/content/home'

const { t } = useI18n()
const { pathFor } = useLocalePath()

const projects = homeContent.codeProjects
const archivePath = computed(() => pathFor('code-archive'))
const copy = computed(() => ({
  heading: t('codeProjects.heading'),
  archive: t('projects.archive'),
  showMore: t('projects.showMore'),
  showLess: t('projects.showLess'),
  githubLabel: t('projects.githubLabel'),
  externalLabel: t('projects.externalLabel'),
}))
</script>
