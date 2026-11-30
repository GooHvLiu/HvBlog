<template>
  <div class="theme-switch" role="group" :aria-label="t('theme.switchLabel')">
    <button
      v-for="item in themes"
      :key="item.id"
      class="theme-option"
      :class="{ 'is-active': item.id === activeTheme }"
      type="button"
      :aria-pressed="item.id === activeTheme"
      :title="t(item.labelKey)"
      @click="setTheme(item.id)"
    >
      {{ t(item.labelKey) }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useTheme } from '@/composables/useTheme'

const { t } = useI18n()
const { themes, activeTheme, setTheme } = useTheme()
</script>

<style scoped lang="scss">
.theme-switch {
  display: inline-flex;
  align-items: center;
  gap: 0.125rem;
  padding: 0.1875rem;
  border: 1px solid var(--lightest-navy);
  border-radius: 62.4375rem;
}

.theme-option {
  padding: 0.3125rem 0.6875rem;
  border: 0;
  border-radius: 62.4375rem;
  background-color: transparent;
  color: var(--slate);
  font-family: var(--font-mono);
  font-size: var(--fz-xxs);
  letter-spacing: 0.04em;
  line-height: 1.4;
  cursor: pointer;
  transition: var(--transition);

  &:hover {
    color: var(--lightest-slate);
  }

  &:focus-visible {
    outline: 0.125rem dashed var(--green);
    outline-offset: 0.1875rem;
  }

  &.is-active {
    background-color: var(--green-tint);
    color: var(--white);
  }
}
</style>
