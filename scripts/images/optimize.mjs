import path from 'node:path'
import sharp from 'sharp'

/**
 * 头像按实际展示宽度生成现代格式。
 * 原图保留给旧浏览器，页面通过 picture 优先选择 AVIF 和 WebP。
 */
const root = path.resolve(import.meta.dirname, '../..')
const source = path.join(root, 'src/assets/images/me.jpg')
const width = 300

await Promise.all([
  sharp(source)
    .resize({ width, withoutEnlargement: true })
    .avif({ quality: 52 })
    .toFile(path.join(root, 'src/assets/images/me.avif')),
  sharp(source)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 68 })
    .toFile(path.join(root, 'src/assets/images/me.webp')),
])

console.log(`images: avatar ${width}px -> avif / webp`)
