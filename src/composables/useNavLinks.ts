import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { navItems } from '@/config/site'
import { homeContent } from '@/content/home'
import { useLocalePath } from './useAppLocale'

export function useNavLinks() {
  const { t } = useI18n()
  const { pathFor } = useLocalePath()

  const hasCode = homeContent.codeFeatured.length > 0 || homeContent.codeProjects.length > 0

  const links = computed(() =>
    navItems
      .filter((item) => item.anchor !== 'code' || hasCode)
      .map((item) => ({
        anchor: item.anchor,
        label: t(item.labelKey),
        to: { path: pathFor('home'), hash: `#${item.anchor}` },
      })),
  )

  return { links }
}
