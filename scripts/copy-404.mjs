import fs from 'node:fs'
import path from 'node:path'

/**
 * 预渲染输出为目录式（/404/index.html），静态托管仍需要一个根级 404.html，
 * 静态托管的 404 回退依赖它。
 */
const dist = path.resolve(import.meta.dirname, '../dist')
const source = path.join(dist, '404', 'index.html')
const target = path.join(dist, '404.html')

if (fs.existsSync(source)) {
  fs.copyFileSync(source, target)
  console.log('[postbuild] 404.html 已生成')
} else {
  console.warn('[postbuild] 未找到 dist/404/index.html，跳过 404.html 生成')
}

// injectManifest 的中间产物，真正注册的是压缩后的 sw.js
const unusedSw = path.join(dist, 'sw.mjs')
if (fs.existsSync(unusedSw)) {
  fs.unlinkSync(unusedSw)
}
