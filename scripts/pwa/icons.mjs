import path from 'node:path'
import sharp from 'sharp'

/**
 * 从 public/icons/icon.svg 生成 PWA 所需的位图尺寸。
 * 先以 384dpi 光栅化再缩到目标尺寸，斜边不会在 1x 屏上出现阶梯；
 * 输出 truecolor PNG，不做调色板量化，避免绿色描边出现色带。
 */
const root = path.resolve(import.meta.dirname, '../..')
const source = path.join(root, 'public/icons/icon.svg')
const output = path.join(root, 'public/icons')

const targets = [
  { name: 'pwa-192.png', size: 192 },
  { name: 'pwa-512.png', size: 512 },
  { name: 'pwa-maskable-512.png', size: 512 },
  { name: 'apple-touch-icon.png', size: 180 },
]

await Promise.all(
  targets.map(({ name, size }) =>
    sharp(source, { density: 384 })
      .resize(size, size, { fit: 'cover', kernel: 'lanczos3' })
      .png({ compressionLevel: 9, palette: false, adaptiveFiltering: true })
      .toFile(path.join(output, name)),
  ),
)

console.log(`pwa: generated ${targets.length} icons`)
