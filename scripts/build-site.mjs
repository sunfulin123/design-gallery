/** Project the same signed release used by Studio into a static, read-only gallery. */
import { hoverPreview } from './hover-preview.mjs'
import fs from 'node:fs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { verifyBytes } from './sign.mjs'

const read = fs.readFileSync
const version = JSON.parse(read('published/latest.json')).version
const root = 'dist/site'
const stage = 'dist/previews'
function extract(name, v) {
  if (!/^\d{4}\.\d{3,4}\.\d{1,4}$/.test(v)) throw Error('Invalid release version')
  execFileSync('tar', ['-xzf', 'published/dsh-design-gallery' + name + '/' + v + '.tgz', '-C', stage])
}
for (const dir of [root, stage]) fs.rmSync(dir, { recursive: true, force: true })
fs.mkdirSync(stage, { recursive: true })
extract('', version)
const dir = stage + '/package/'
const bytes = read(dir + 'index.json')
if (!verifyBytes(bytes, read(dir + 'index.json.sig'), JSON.parse(read('policy/keys.json')).keys)) throw Error('Invalid signature')
const index = JSON.parse(bytes)
for (const v of new Set(index.designs.map(e => e.pack.v))) extract('-packs', v)
fs.cpSync('site', root, { recursive: true })
fs.mkdirSync(root + '/media')
function checked(file, meta) {
  const data = read(dir + file)
  if (data.length !== meta.size || createHash('sha256').update(data).digest('hex') !== meta.sha256) throw Error('Invalid asset ' + file)
  return data
}
function image(meta, prefix = '') {
  const url = 'media/' + meta.sha256 + (prefix ? '.jpg' : '.webp')
  fs.writeFileSync(root + '/' + url, checked(prefix + meta.p, meta))
  return url
}
function entry(e) {
  return { id: e.id, name: e.title.en, description: e.description.en, kind: e.kind, size: e.size }
}
function livePreview(entry) {
  const preview = hoverPreview(entry, checked)
  if (!preview) return
  const data = JSON.stringify(preview)
  const url = 'media/' + createHash('sha256').update(data).digest('hex') + '.json'
  fs.writeFileSync(root + '/' + url, data)
  return url
}
const catalog = {
  version,
  templates: index.designs.map(e => ({
    ...entry(e), live: livePreview(e), thumb: image(e.thumb),
    screens: e.screens.map((s, i) => ({ title: s.title.en, url: image(e.shots[i], e.pack.path) }))
  })),
  styles: index.styles.map(e => ({
    ...entry(e), colors: e.style.c, font: e.style.head, notes: e.style.nen, radius: e.style.radius,
    weight: e.style.w, shadow: e.style.shadow, tokens: e.tokens, guidance: e.guidance
  })),
  components: index.components.map(e => {
    const code = checked('components/' + e.id + '.html', e).toString()
    const meta = JSON.parse(code.match(/<script type="application\/json" id="meta">([\s\S]*?)<\/script>/)[1])
    const url = 'media/' + e.sha256 + '.txt'
    // Never publish executable HTML at the site's origin. Only an opaque frame may run a preview.
    fs.writeFileSync(root + '/' + url, code)
    return { id: e.id, name: meta.en, kind: meta.cat, description: meta.desc_en, hint: meta.hint_en, url }
  }),
  systems: index.systems.map(e => ({ ...entry(e), thumb: image(e.thumb) }))
}
for (const [key, list] of Object.entries(catalog)) {
  if (!Array.isArray(list)) continue
  if (list.some(e => !e.name || !/^[a-z0-9_-]+$/.test(e.id))) throw Error('Missing name or invalid id in ' + key)
  console.log(key, list.length)
}
fs.writeFileSync(root + '/gallery.json', JSON.stringify(catalog))
fs.rmSync(stage, { recursive: true })
