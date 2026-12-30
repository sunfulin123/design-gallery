import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { collectComponents, nextVersion } from '../scripts/studio-release.mjs'

test('versions advance across batches, years and clock skew', () => {
  assert.equal(nextVersion('2026.1231.6', '2027.101.1'), '2027.101.1')
  assert.equal(nextVersion('2026.101.1', '2026.101.1'), '2026.101.2')
  assert.equal(nextVersion('2026.101.1', '2025.1231.1'), '2026.101.2')
})

test('component manifest binds the file name, id and exact bytes', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gallery-'))
  t.after(() => fs.rmSync(dir, { recursive: true }))
  const dest = path.join(dir, 'out')
  const file = path.join(dir, 'ai-capsule.html')
  fs.writeFileSync(file, '<script type="application/json" id="meta">{"id":"ai-capsule","cat":"ai","en":"AI","prompt_en":"Capsule"}</script><style data-comp></style><div data-comp="ai-capsule"></div>')
  const [entry] = collectComponents(dir, dest)
  assert.equal(entry.size, fs.statSync(file).size)
  fs.appendFileSync(file, ' ')
  assert.notEqual(entry.sha256, collectComponents(dir, dest)[0].sha256)
  fs.renameSync(file, path.join(dir, 'wrong.html'))
  assert.throws(() => collectComponents(dir, dest), /Invalid component/)
})

test('gallery source and inline preview scripts stay in English', () => {
  for (const dir of ['components', 'systems', 'templates']) {
    for (const file of fs.readdirSync(dir, { recursive: true })) {
      if (!/\.(html?|svg|css|json|js|md)$/i.test(file)) continue
      const source = path.join(dir, file)
      assert.doesNotMatch(fs.readFileSync(source, 'utf8'), /\p{Script=Han}/u, source)
    }
  }
})

test('Workspace exposes one offline starter with an editable order detail', () => {
  const root = 'templates/sunfulin123__talkdesk-workspace/'
  const template = JSON.parse(fs.readFileSync(root + 'design.json', 'utf8'))
  assert.equal(template.screens.length, 1)
  const page = fs.readFileSync(root + template.screens[0].file, 'utf8')
  assert.match(page, /<main>\s*<h1>[^<]+<\/h1>\s*<p>[^<]+<\/p>\s*<details(?: open)?>\s*<summary>[^<]+<\/summary>\s*<h2>[^<]+<\/h2>\s*<p>[^<]+<\/p>\s*<\/details>\s*<\/main>/)
  assert.doesNotMatch(page, /<script|https?:\/\//i)
})

test('hover uses at most three signed screens and their styles and images', async () => {
  const { hoverPreview } = await import('../scripts/hover-preview.mjs')
  const screens = ['a', 'b', 'c', 'd'].map(x => ({ file: x + '.html' }))
  const files = [...screens.map(s => s.file), 'app.css', 'cover.jpg', 'label.svg', 'script.js'].map(p => ({ p }))
  const entry = { id: 'sample', pack: { path: 'root/' }, screens, files, kind: 'app' }
  assert.equal(hoverPreview(entry), undefined)
  entry.motion = true
  const preview = hoverPreview(entry, (path, meta) => {
    assert.equal(path, 'root/' + meta.p)
    return Buffer.from(meta.p)
  })
  assert.deepEqual(preview.pages, ['a.html', 'b.html', 'c.html'])
  assert.equal(preview.size, '390x844')
  assert.equal(preview.files['app.css'], 'app.css')
  assert.match(preview.files['cover.jpg'], /^data:image\/jpeg;base64,/)
  assert.match(preview.files['label.svg'], /^data:image\/svg\+xml;base64,/)
  assert.equal(preview.files['script.js'], undefined)
  assert.equal(preview.files['d.html'], undefined)
  assert.throws(() => hoverPreview({ ...entry, files: [] }), /Missing live screen/)
})

test('hover resolves responsive images, inline backgrounds and sprite icons without network requests', async () => {
  const { liveDocument } = await import('../site/live-document.js')
  const page = '<head></head><body style="background:url(x.webp) no-repeat"><source srcset="x.webp"><svg><use href="icons.svg#flag"/></svg></body>'
  const image = 'data:image/webp;base64,AA=='
  const sprite = 'data:image/svg+xml;base64,' + Buffer.from('<svg><symbol id="flag"></symbol></svg>').toString('base64')
  const html = liveDocument({ pages: ['a.html'], files: { 'a.html': page, 'x.webp': image, 'icons.svg': sprite } }, 0)
  assert.ok(html.includes('style="background:url(' + image + ') no-repeat"'))
  assert.ok(html.includes('srcset="' + image + '"'))
  assert.ok(html.includes('href="#flag"'))
  assert.equal(html.match(/<symbol id="flag">/g)?.length, 1)
  assert.ok(html.includes("default-src 'none'"))
})
