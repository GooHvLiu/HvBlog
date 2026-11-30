import fs from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright-core'

/**
 * 离线回访检查。
 * 先让 Service Worker 接管页面，再切断网络，验证已预缓存的路由仍可打开。
 */
const root = path.resolve(import.meta.dirname, '../..')
const reportPath = path.resolve(root, 'docs/pwa-offline-report.json')
const baseUrl = process.env.PREVIEW_URL || 'http://localhost:4173'

/** 各平台的常见安装位置；都找不到时用 CHROME_PATH 指定 */
const CHROME_CANDIDATES = {
  win32: [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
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

  if (!found) throw new Error('未找到 Chrome，请用 CHROME_PATH 指定可执行文件')

  return found
}

const chromePath = resolveChrome()

const browser = await chromium.launch({ executablePath: chromePath, headless: true })
const context = await browser.newContext()
const page = await context.newPage()

await page.goto(`${baseUrl}/archive`, { waitUntil: 'load' })
await page.waitForFunction(() => navigator.serviceWorker?.controller !== null, undefined, {
  timeout: 10000,
})

await context.setOffline(true)
await page.reload({ waitUntil: 'domcontentloaded' })
await page.waitForTimeout(1200)

const result = await page.evaluate(() => {
  const heading = document.querySelector('h1')?.textContent?.trim() ?? ''

  return {
    title: document.title,
    lang: document.documentElement.lang,
    heading,
    controlled: navigator.serviceWorker?.controller?.scriptURL ?? '',
    hasBody: heading.length > 0,
  }
})

await context.setOffline(false)
await browser.close()

await fs.writeFile(reportPath, `${JSON.stringify(result, null, 2)}\n`)

console.log(`pwa:offline ${result.hasBody ? 'ok' : 'failed'} / ${result.title}`)
if (!result.hasBody) process.exitCode = 1
