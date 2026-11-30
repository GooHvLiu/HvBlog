import fs from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright-core'

/**
 * 视觉与布局检查。
 * 只固定三档视口的真实截图与横向溢出指标，便于每次改版后复核桌面、平板与手机布局。
 */
const root = path.resolve(import.meta.dirname, '../..')
const output = path.resolve(root, 'docs/visual')
const baseUrl = process.env.PREVIEW_URL || 'http://localhost:4173'

/** 各平台的常见安装位置；都找不到时用 CHROME_PATH 指定 */
const CHROME_CANDIDATES = {
  win32: [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  ],
  darwin: [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ],
  linux: [
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ],
}

function resolveChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH

  const found = (CHROME_CANDIDATES[process.platform] ?? []).find((item) => existsSync(item))

  if (!found) throw new Error('未找到 Chrome / Edge / Chromium，请用 CHROME_PATH 指定可执行文件')

  return found
}

const chromePath = resolveChrome()

const pages = [
  { name: 'home', path: '/' },
  { name: 'works-archive', path: '/archive' },
  { name: 'code-archive', path: '/code-archive' },
]

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
]

await fs.mkdir(output, { recursive: true })

const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
})

const report = []

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()

  for (const target of pages) {
    await page.goto(`${baseUrl}${target.path}`, { waitUntil: 'load' })
    await page.waitForTimeout(1200)

    // 全页截图不会自动触发懒加载，先滚一遍再回到顶部
    await page.evaluate(async () => {
      const step = Math.max(window.innerHeight / 2, 400)
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((resolve) => window.setTimeout(resolve, 60))
      }
      window.scrollTo(0, 0)
    })

    const images = page.locator('img')
    const imageCount = await images.count()
    for (let index = 0; index < imageCount; index += 1) {
      await images.nth(index).scrollIntoViewIfNeeded()
      await page.waitForTimeout(250)
    }

    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForTimeout(600)

    const metrics = await page.evaluate(() => ({
      title: document.title,
      lang: document.documentElement.lang,
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      bodyScrollWidth: document.body.scrollWidth,
      pictures: document.querySelectorAll('picture').length,
      copyButtons: document.querySelectorAll('.code-copy').length,
    }))

    const file = path.join(output, `${target.name}-${viewport.name}.png`)
    await page.screenshot({ path: file, fullPage: true, animations: 'disabled' })

    report.push({
      page: target.name,
      viewport: viewport.name,
      file: path.relative(root, file).replaceAll('\\', '/'),
      ...metrics,
      overflow: metrics.scrollWidth > metrics.clientWidth,
    })
  }

  await context.close()
}

await browser.close()
await fs.writeFile(path.join(output, 'report.json'), `${JSON.stringify(report, null, 2)}\n`)

const overflow = report.filter((item) => item.overflow)

console.log(`visual: ${report.length} screenshots / ${overflow.length} overflow`)
for (const item of overflow) {
  console.error(
    `overflow: ${item.page} @ ${item.viewport} (${item.scrollWidth}/${item.clientWidth})`,
  )
}

if (overflow.length > 0) process.exitCode = 1
