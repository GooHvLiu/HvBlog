/**
 * 预览环境烟雾检查。
 * 只验证关键页面和 PWA 入口能返回 200，不替代线上 404 检查。
 */
const baseUrl = (process.env.PREVIEW_URL || 'http://127.0.0.1:4173').replace(/\/+$/, '')
const routes = ['/', '/archive', '/code-archive', '/manifest.webmanifest', '/sw.js']

async function waitForPreview() {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    try {
      const response = await fetch(baseUrl)

      if (response.ok) return
    } catch {
      // preview 还没起好，继续等
    }

    await new Promise((resolve) => setTimeout(resolve, 500))
  }

  throw new Error(`preview 未就绪：${baseUrl}`)
}

await waitForPreview()

let failures = 0

for (const route of routes) {
  const response = await fetch(`${baseUrl}${route}`, { redirect: 'manual' })
  const ok = response.status === 200

  console.log(`${ok ? 'ok' : 'fail'} ${response.status} ${route}`)

  if (!ok) failures += 1
}

if (failures > 0) process.exitCode = 1
