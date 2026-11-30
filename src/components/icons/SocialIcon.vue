<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="['feather', `feather-${slug}`]"
    aria-hidden="true"
    focusable="false"
  >
    <g v-if="name === 'GitHub'">
      <path
        d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
      />
    </g>

    <g v-else-if="name === 'Bilibili'">
      <rect x="2.5" y="7" width="19" height="13" rx="3" />
      <path d="M7 7 5.5 3M17 7l1.5-4" />
      <path d="M7.5 12v3M16.5 12v3" />
    </g>

    <g v-else-if="name === 'WeChat'">
      <path
        d="M9 4.5c-3.6 0-6.5 2.3-6.5 5.2 0 1.6.9 3 2.3 4l-.6 2 2.5-1.3c.7.2 1.5.3 2.3.3 3.6 0 6.5-2.3 6.5-5.2S12.6 4.5 9 4.5z"
      />
      <path
        d="M15.5 9.5c3.3 0 6 2.1 6 4.8 0 1.5-.9 2.8-2.2 3.7l.5 1.9-2.3-1.2c-.6.1-1.3.2-2 .2-3.3 0-6-2.1-6-4.8s2.7-4.6 6-4.6z"
      />
    </g>
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { IconName } from '@/config/site'

const props = defineProps<{ name: IconName }>()

const slug = computed(() => props.name.toLowerCase())
</script>
