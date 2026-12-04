import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const root = 'public/images'

async function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name)
    if (ent.isDirectory()) {
      await walk(p)
      continue
    }
    if (!/\.jpe?g$/i.test(ent.name)) continue
    const out = p.replace(/\.jpe?g$/i, '.webp')
    const meta = await sharp(p).metadata()
    let pipeline = sharp(p).rotate()
    const maxEdge = Math.max(meta.width || 0, meta.height || 0)
    if (maxEdge > 1600) {
      pipeline = pipeline.resize({
        width: (meta.width || 0) >= (meta.height || 0) ? 1600 : undefined,
        height: (meta.height || 0) > (meta.width || 0) ? 1600 : undefined,
        withoutEnlargement: true,
      })
    }
    await pipeline.webp({ quality: 78, effort: 6 }).toFile(out)
    console.log(`${p} -> ${out}`)
  }
}

await walk(root)

await sharp('public/images/blerta-portrait-nerve.jpg')
  .resize(840, 840, { fit: 'cover' })
  .webp({ quality: 76, effort: 6 })
  .toFile('public/images/blerta-portrait-nerve-840.webp')

await sharp('public/images/blerta-portrait-nerve.jpg')
  .resize(640, 640, { fit: 'cover' })
  .webp({ quality: 76, effort: 6 })
  .toFile('public/images/blerta-portrait-nerve-640.webp')

console.log('Hero responsive sizes updated')
