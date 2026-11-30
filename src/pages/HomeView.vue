<template>
  <Hero />
  <About />
  <Jobs />
  <WorksFeatured />
  <WorksProjects />
  <CodeFeatured />
  <CodeProjects />
  <Contact />
</template>

<script setup lang="ts">
import About from '@/components/sections/About.vue'
import CodeFeatured from '@/components/sections/CodeFeatured.vue'
import CodeProjects from '@/components/sections/CodeProjects.vue'
import Contact from '@/components/sections/Contact.vue'
import Hero from '@/components/sections/Hero.vue'
import Jobs from '@/components/sections/Jobs.vue'
import WorksFeatured from '@/components/sections/WorksFeatured.vue'
import WorksProjects from '@/components/sections/WorksProjects.vue'
import { useAppSeo } from '@/composables/useAppSeo'
useAppSeo({ titleKey: 'seo.homeTitle' })
</script>
