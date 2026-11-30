<template>
  <div class="side-rail" :class="`side-rail--${orientation}`">
    <slot />
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ orientation?: 'left' | 'right' }>(), {
  orientation: 'left',
})
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixins.scss' as *;

.side-rail {
  width: 2.5rem;
  position: fixed;
  bottom: 0;
  z-index: 10;
  color: var(--light-slate);
}

.side-rail--left {
  left: 2.5rem;
  right: auto;
}

.side-rail--right {
  left: auto;
  right: 2.5rem;
}

@include below(1080px) {
  .side-rail--left {
    left: 1.25rem;
  }

  .side-rail--right {
    right: 1.25rem;
  }
}

@include below(768px) {
  .side-rail {
    display: none;
  }
}
</style>
