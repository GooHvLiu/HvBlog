<template>
  <section id="contact" ref="revealTarget" class="contact reveal">
    <h2 class="numbered-heading overline">{{ t('contact.overline') }}</h2>

    <h2 class="title">{{ t('contact.title') }}</h2>

    <p>{{ t('contact.description') }}</p>

    <a class="email-link" :href="mailtoHref">{{ t('contact.cta') }}</a>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { email } from '@/config/site'
import { useReveal } from '@/composables/useReveal'

const { t } = useI18n()
const revealTarget = ref<HTMLElement | null>(null)

useReveal(revealTarget)

const mailtoHref = `mailto:${email}`
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixins.scss' as *;

.contact {
  max-width: 37.5rem;
  margin: 0 auto 6.25rem;
  text-align: center;

  @include below(768px) {
    margin: 0 auto 3.125rem;
  }

  .overline {
    display: block;
    margin-bottom: 1.25rem;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: var(--fz-md);
    font-weight: 400;

    &::before {
      bottom: 0;
      font-size: var(--fz-sm);
    }

    &::after {
      display: none;
    }
  }

  .title {
    font-size: clamp(2.5rem, 5vw, 3.75rem);
  }

  p {
    max-width: 37.5rem;
    margin: 1.25rem auto 0;
    color: var(--slate);
    font-size: var(--fz-lg);
    line-height: 2rem;
    text-align: left;
  }

  .email-link {
    @include big-button;

    margin-top: 3.125rem;
  }
}
</style>
