import fs from 'node:fs'
import path from 'node:path'
import { loadEnv } from 'vite'

/**
 * 基于预渲染结果生成站点地图与 robots。
 * 语言清单读 src/config/locales.json，页面地址按前缀展开，
 * 单语时不会输出 hreflang 互指，多语时按清单自动补齐。
 */
const root = path.resolve(import.meta.dirname, '../..')
const dist = path.join(root, 'dist')
const localesFile = path.join(root, 'src/config/locales.json')

if (!fs.existsSync(dist)) {
  throw new Error('dist 不存在，请先执行 vite-ssg build')
}

const localeConfig = JSON.parse(fs.readFileSync(localesFile, 'utf8'))
const locales = localeConfig.locales
const defaultLocale = locales.find((item) => item.id === localeConfig.defaultLocale) ?? locales[0]
const hasAlternates = locales.length > 1

const env = loadEnv(process.env.NODE_ENV || 'production', root, '')
const siteUrl = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || 'https://example.com').replace(
  /\/+$/,
  '',
)
const basePath = process.env.VITE_BASE_PATH || env.VITE_BASE_PATH || '/'

const today = new Date().toISOString().slice(0, 10)

function joinPath(prefix, pathname) {
  const segments = [prefix, pathname]
    .map((segment) => segment.replace(/^\/+|\/+$/g, ''))
    .filter(Boolean)

  return segments.length > 0 ? `/${segments.join('/')}` : '/'
}

function absolute(pathname) {
  return `${siteUrl}${pathname}`
}

function localizedPath(pathname, locale) {
  return joinPath(basePath, joinPath(locale.prefix, pathname))
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

const logicalRoutes = [
  { path: '/', lastmod: today },
  { path: '/archive', lastmod: today },
  { path: '/code-archive', lastmod: today },
]

const sitemapEntries = []

for (const route of logicalRoutes) {
  const paths = Object.fromEntries(
    locales.map((item) => [item.id, localizedPath(route.path, item)]),
  )

  for (const locale of locales) {
    sitemapEntries.push({
      loc: absolute(paths[locale.id]),
      lastmod: route.lastmod,
      alternates: paths,
    })
  }
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  hasAlternates
    ? '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
    : '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapEntries.flatMap((entry) => [
    '  <url>',
    `    <loc>${escapeXml(entry.loc)}</loc>`,
    `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`,
    ...(hasAlternates
      ? [
          ...locales.map(
            (locale) =>
              `    <xhtml:link rel="alternate" hreflang="${locale.id}" href="${escapeXml(
                absolute(entry.alternates[locale.id]),
              )}" />`,
          ),
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(
            absolute(entry.alternates[defaultLocale.id]),
          )}" />`,
        ]
      : []),
    '  </url>',
  ]),
  '</urlset>',
].join('\n')

fs.writeFileSync(path.join(dist, 'sitemap.xml'), `${sitemap}\n`)

const robots = [
  'User-agent: *',
  'Allow: /',
  ...locales.map((locale) => `Disallow: ${localizedPath('/404', locale)}`),
  '',
  `Sitemap: ${absolute(joinPath(basePath, '/sitemap.xml'))}`,
].join('\n')

fs.writeFileSync(path.join(dist, 'robots.txt'), `${robots}\n`)

console.log(`seo: sitemap ${sitemapEntries.length} urls / robots ready`)
