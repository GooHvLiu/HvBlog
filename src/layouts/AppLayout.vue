<template>
  <div id="root">
    <a class="skip-to-content" href="#content">{{ t('common.skipToContent') }}</a>
    <div class="content-shell">
      <NavBar />
      <SocialRail />
      <EmailRail />

      <div id="content">
        <main id="main" :class="{ fillHeight: isHome }">
          <RouterView />
        </main>

        <AppFooter />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterView, useRoute } from 'vue-router'
import AppFooter from '@/components/AppFooter.vue'
import EmailRail from '@/components/EmailRail.vue'
import NavBar from '@/components/NavBar.vue'
import SocialRail from '@/components/SocialRail.vue'

const { t } = useI18n()
const route = useRoute()

const isHome = computed(() => route.meta.key === 'home')
</script>

<style scoped lang="scss">
.content-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
</style>
