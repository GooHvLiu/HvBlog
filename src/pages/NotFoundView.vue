<template>
  <div class="container not-found">
    <p class="not-found__code">404</p>
    <h1>{{ t('notFound.title') }}</h1>
    <p class="not-found__desc">{{ t('notFound.description') }}</p>

    <RouterLink class="not-found__action" :to="pathFor('home')">
      {{ t('notFound.backHome') }}
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import { useLocalePath } from '@/composables/useAppLocale'
import { useAppSeo } from '@/composables/useAppSeo'

const { t } = useI18n()
const { pathFor } = useLocalePath()

useAppSeo({ titleKey: 'seo.notFoundTitle', noindex: true })
</script>

<style scoped lang="scss">
.not-found {
  padding-block: 7.5rem 8.75rem;
  text-align: center;

  h1 {
    font-size: var(--fz-3xl);
  }
}

.not-found__code {
  color: var(--green);
  font-family: var(--font-mono);
  font-size: var(--fz-display);
  line-height: 1;
}

.not-found__desc {
  max-width: 28.75rem;
  margin: 1rem auto 0;
}

.not-found__action {
  display: inline-flex;
  align-items: center;
  height: 2.75rem;
  margin-top: 1.75rem;
  padding-inline: 1.375rem;
  border-radius: var(--border-radius);
  background-color: var(--green);
  color: var(--navy);
  font-size: var(--fz-sm);

  &:hover {
    background-color: var(--green);
    background-color: color-mix(in srgb, var(--green) 85%, var(--white));
    color: var(--navy);
  }
}
</style>
