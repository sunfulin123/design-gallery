/** Render optional component contact sheets in a fresh, offline Chrome context. */
import fs from 'node:fs'
import { createHash } from 'node:crypto'
import { chromium } from 'playwright-core'

const dir = 'components/previews'
const files = fs.readdirSync('components').filter(f => f.endsWith('.html')).sort()
const components = files.map(file => fs.readFileSync('components/' + file))
const columns = 12
const rows = Math.ceil(files.length / columns)
const width = 240, height = 167
const browser = await chromium.launch({channel: 'chrome'})
try {
  fs.mkdirSync(dir, { recursive: true })
  for (const colorScheme of ['light', 'dark']) {
    const page = await browser.newPage({ colorScheme, reducedMotion: 'reduce', offline: true,
      viewport: { width: columns * width, height } })
    const session = await page.context().newCDPSession(page)
    await page.route('**/*', route => route.abort())
    const origin = 'https://previews.invalid/'
    await page.route(origin, route => route.fulfill({ contentType: 'text/html',
      body: '<style>body{margin:0;display:grid;grid-template-columns:repeat(' + columns + ',1fr)}iframe{border:0}</style><body></body>' }))
    const policy = "sandbox allow-scripts; default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
    await page.route(origin + 'card/**', route => {
      const i = Number(new URL(route.request().url()).pathname.slice('/card/'.length))
      return route.fulfill({ contentType: 'text/html; charset=utf-8', headers: { 'Content-Security-Policy': policy }, body: components[i] })
    })
    await page.goto(origin)
    await page.evaluate(([width, height]) => { window.sheet = new OffscreenCanvas(width, height) }, [columns * width, rows * height])
    for (let row = 0; row < rows; row++) {
      await page.evaluate(async ({ width, height, urls }) => {
        document.body.replaceChildren()
        await Promise.all(urls.map(url => new Promise(resolve => {
          const frame = document.createElement('iframe')
          frame.width = width
          frame.height = height
          frame.setAttribute('sandbox', 'allow-scripts')
          frame.onload = resolve
          frame.src = url
          document.body.append(frame)
        })))
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      }, { width, height, urls: files.slice(row * columns, (row + 1) * columns).map((_, i) => origin + 'card/' + (row * columns + i) + '?still&theme=' + colorScheme) })
      await page.waitForTimeout(220)
      const { data } = await session.send('Page.captureScreenshot', { format: 'png' })
      await page.evaluate(async ({ data, y }) => {
        const image = new Image()
        image.src = 'data:image/png;base64,' + data
        await image.decode()
        window.sheet.getContext('2d').drawImage(image, 0, y)
      }, { data, y: row * height })
    }
    const data = await page.evaluate(async () => {
      const blob = await window.sheet.convertToBlob({ type: 'image/webp', quality: .84 })
      return new Promise(resolve => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result.split(',')[1])
        reader.readAsDataURL(blob)
      })
    })
    fs.writeFileSync(dir + '/' + colorScheme + '.webp', Buffer.from(data, 'base64'))
    await page.close()
  }
  const hashes = components.map(b => createHash('sha256').update(b).digest('hex'))
  fs.writeFileSync(dir + '/grid.json', JSON.stringify({ columns, rows, hashes }, null, 2) + '\n')
} finally {
  await browser.close()
}
