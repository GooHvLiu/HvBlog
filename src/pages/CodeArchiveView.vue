<template>
  <ArchiveTable :copy="copy" :projects="projects" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ArchiveTable from '@/components/archive/ArchiveTable.vue'
import { useAppSeo } from '@/composables/useAppSeo'
import { homeContent } from '@/content/home'

const { t } = useI18n()
const projects = homeContent.codeArchiveProjects
const copy = computed(() => ({
  heading: t('codeArchive.heading'),
  subtitle: t('codeArchive.subtitle'),
  year: t('archive.year'),
  title: t('archive.title'),
  madeAt: t('archive.madeAt'),
  builtWith: t('archive.builtWith'),
  link: t('archive.link'),
  externalLabel: t('archive.externalLabel'),
  githubLabel: t('archive.githubLabel'),
  iosLabel: t('archive.iosLabel'),
  androidLabel: t('archive.androidLabel'),
}))

useAppSeo({ titleKey: 'codeArchive.heading', descriptionKey: 'codeArchive.subtitle' })
</script>
