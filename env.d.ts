/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

interface ImportMetaEnv {
  /** 站点名称，用于标题与页头 */
  readonly VITE_APP_TITLE: string
  /** 站点默认描述，用于 SEO 兜底 */
  readonly VITE_APP_DESCRIPTION: string
  /** 站点正式域名，用于 canonical；语言多于一种时也用于 hreflang */
  readonly VITE_SITE_URL: string
  /** 联系邮箱，用于 Contact 区与页脚 */
  readonly VITE_CONTACT_EMAIL?: string
  /** 部署在子路径时的站点前缀，根路径留空 */
  readonly VITE_BASE_PATH?: string
  /** 简历地址，留空时隐藏导航入口 */
  readonly VITE_RESUME_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
