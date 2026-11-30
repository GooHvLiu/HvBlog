<template>
  <SideRail orientation="left">
    <ul class="social-list">
      <li v-for="link in visibleSocialLinks" :key="link.name">
        <a :href="link.url" :aria-label="t(link.labelKey)" target="_blank" rel="noreferrer">
          <SocialIcon :name="link.name" />
        </a>
      </li>
    </ul>
  </SideRail>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SideRail from '@/components/SideRail.vue'
import SocialIcon from '@/components/icons/SocialIcon.vue'
import { visibleSocialLinks } from '@/config/site'

const { t } = useI18n()
</script>

<style scoped lang="scss">
.social-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;

  &::after {
    content: '';
    display: block;
    width: 1px;
    height: 5.625rem;
    margin: 0 auto;
    background-color: var(--light-slate);
  }

  li:last-of-type {
    margin-bottom: 1.25rem;
  }

  a {
    padding: 0.625rem;

    &:hover,
    &:focus {
      transform: translateY(-0.1875rem);
    }

    svg {
      width: 1.25rem;
      height: 1.25rem;
    }
  }
}
</style>
