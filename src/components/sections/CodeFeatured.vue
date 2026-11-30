<template>
  <FeaturedProjects v-if="projects.length" section-id="code" :projects="projects" :copy="copy" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import FeaturedProjects from '@/components/sections/FeaturedProjects.vue'
import { homeContent } from '@/content/home'

const { t } = useI18n()
const projects = homeContent.codeFeatured
const copy = computed(() => ({
  heading: t('codeFeatured.heading'),
  overline: t('codeFeatured.overline'),
  learnMore: t('projects.learnMore'),
  learnMoreLabel: t('projects.learnMoreLabel'),
  githubLabel: t('projects.githubLabel'),
  externalLabel: t('projects.externalLabel'),
}))
</script>
