<template>
  <SideRail orientation="right">
    <div class="email-rail">
      <a :href="`mailto:${email}`">{{ email }}</a>
    </div>
  </SideRail>
</template>

<script setup lang="ts">
import SideRail from '@/components/SideRail.vue'
import { email } from '@/config/site'
</script>

<style scoped lang="scss">
.email-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;

  &::after {
    content: '';
    display: block;
    width: 1px;
    height: 5.625rem;
    margin: 0 auto;
    background-color: var(--light-slate);
  }

  a {
    margin: 1.25rem auto;
    padding: 0.625rem;
    font-family: var(--font-mono);
    font-size: var(--fz-xxs);
    line-height: var(--fz-lg);
    letter-spacing: 0.1em;
    writing-mode: vertical-rl;

    &:hover,
    &:focus {
      transform: translateY(-0.1875rem);
    }
  }
}
</style>
