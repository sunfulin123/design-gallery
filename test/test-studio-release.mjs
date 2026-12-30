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
