/** Build all changed batches from the last signed release. Only the final catalog is signed. */
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { build, contentSha, renderAll, todayVersion } from './build-index.mjs'
import { verifyBytes } from './sign.mjs'

const read = p => fs.readFileSync(p)
const json = p => JSON.parse(read(p))
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
const cap = 40 * 1024 * 1024

export function collectComponents(dir, dest) {
  const files = []
  fs.mkdirSync(dest, { recursive: true })
  for (const file of fs.readdirSync(dir).sort()) {
    if (!file.endsWith('.html')) continue
    const id = file.slice(0, -5)
    const input = path.join(dir, file)
    if (!/^[a-z][a-z0-9-]{1,40}$/.test(id) || !fs.lstatSync(input).isFile()) throw Error('Invalid component: ' + file)
    const bytes = read(input)
    const raw = bytes.toString()
    const meta = JSON.parse(raw.match(/<script type="application\/json" id="meta">([\s\S]*?)<\/script>/)?.[1] || '{}')
    if (bytes.length > 512 * 1024 || meta.id !== id || !meta.en || !meta.cat || !meta.prompt_en ||
        !raw.includes('<style data-comp>') || !raw.includes('data-comp="' + id + '"')) throw Error('Invalid component metadata: ' + file)
    fs.writeFileSync(path.join(dest, file), bytes)
    files.push({ id, size: bytes.length, sha256: digest(bytes) })
  }
  return files
}

/** Bind each preview to the exact component bytes. New or edited examples still use the live frame. */
export function collectPreviews(dir, dest, entries) {
  const { columns, rows, hashes } = json(path.join(dir, 'grid.json'))
  const grid = { columns, rows }
  for (const scheme of ['light', 'dark']) {
    const file = scheme + '.webp'
    const bytes = read(path.join(dir, file))
    if (bytes.toString('ascii', 8, 12) !== 'WEBP') throw Error('Invalid preview: ' + file)
    grid[scheme] = { size: bytes.length, sha256: digest(bytes) }
    fs.writeFileSync(path.join(dest, file), bytes)
  }
  for (const entry of entries) {
    const cell = hashes.indexOf(entry.sha256)
    if (cell >= 0) entry.cell = cell
  }
  return grid
}

function previous() {
  const { version } = json('published/latest.json')
  if (!/^\d{4}\.\d{3,4}\.\d{1,4}$/.test(version)) throw Error('Invalid previous release')
  fs.mkdirSync('prev', { recursive: true })
  execFileSync('tar', ['-xzf', 'published/dsh-design-gallery/' + version + '.tgz', '-C', 'prev'])
  const bytes = read('prev/package/index.json')
  if (!verifyBytes(bytes, read('prev/package/index.json.sig'), json('policy/keys.json').keys)) throw Error('Untrusted previous release')
  return { version, index: JSON.parse(bytes) }
}

export function nextVersion(version, today = todayVersion()) {
  const base = today.split('.').slice(0, 2).join('.')
  const parts = version.split('.').map(Number)
  const [year, day] = base.split('.').map(Number)
  if (year > parts[0] || (year === parts[0] && day > parts[1])) return base + '.1'
  if (parts[2] >= 9999) throw Error('No more versions today')
  return parts.slice(0, 2).join('.') + '.' + (parts[2] + 1)
}

async function stage() {
  for (const dir of ['prev', 'release']) fs.rmSync(dir, { recursive: true, force: true })
  const last = previous()
  const original = last.index
  await renderAll({ out: 'shots', previous: [...original.designs, ...original.systems] })
  let prev = original, prevDir = 'prev/package', version = last.version
  fs.mkdirSync('release/packs', { recursive: true })
  const history = new Map()
  for (;;) {
    version = nextVersion(version)
    const out = 'out/' + version
    const r = await build({ out, prev, prevDir, history, packsVersion: version, shotsFrom: 'shots' })
    const errors = r.skipped.filter(e => e.why !== 'nextBatch')
    if (errors.length || (r.skipped.length && !r.packed)) throw Error(JSON.stringify(r.skipped))
    if (r.packed) {
      const archive = 'release/packs/' + version + '.tgz'
      fs.renameSync(out + '/packs', out + '/package')
      execFileSync('tar', ['-czf', archive, '-C', out, 'package/d'])
      if (fs.statSync(archive).size > cap) throw Error('Batch too large')
    }
    prev = r.index
    prevDir = out + '/catalog'
    if (!r.skipped.length) break
  }
  for (const e of [...prev.designs, ...prev.systems]) {
    if (!e.thumb || (e.type === 'template' && e.shots?.length !== e.screens.length)) throw Error('Missing preview: ' + e.id)
    if (!fs.existsSync('release/packs/' + e.pack.v + '.tgz') && !fs.existsSync('published/dsh-design-gallery-packs/' + e.pack.v + '.tgz')) throw Error('Missing batch: ' + e.pack.v)
  }
  const dest = 'release/package'
  fs.mkdirSync(dest)
  fs.renameSync(prevDir + '/thumbs', dest + '/thumbs')
  prev.components = collectComponents('components', dest + '/components')
  prev.componentPreviews = collectPreviews('components/previews', dest + '/components', prev.components)
  if (contentSha(prev) === contentSha(original)) return console.log('No content changes')
  fs.writeFileSync(dest + '/index.json', JSON.stringify(prev))
  fs.writeFileSync('release/latest.json', JSON.stringify({ version }) + '\n')
  console.log(version, prev.designs.length, prev.styles.length, prev.systems.length, prev.components.length)
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'changed=true\n')
}

if (import.meta.main || process.argv[1] === path.resolve('scripts/studio-release.mjs')) await stage()
