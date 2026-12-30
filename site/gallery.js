import { liveDocument } from './live-document.js'
// Keep previews and navigation local to the published snapshot.
const $ = selector => document.querySelector(selector)
const el = (tag, cls = '', text = '') => {
  const node = document.createElement(tag)
  node.className = cls
  node.textContent = text
  return node
}
const sections = { templates: 'Templates', styles: 'Styles', components: 'Components', systems: 'Design systems' }
const kinds = {
  web: 'Web', app: 'App', desktop: 'Desktop', poster: 'Poster', slides: 'Slides', embedded: 'Embedded',
  miniprogram: 'Mini app', bigscreen: 'Dashboard', diagram: 'Diagram', tablet: 'Tablet', email: 'Email',
  framed: 'Custom frame', dshplugin: 'Plugin', document: 'Document', resume: 'Résumé', mobile: 'Mobile',
  shop: 'Commerce', chart: 'Charts', ai: 'AI', bg: 'Backgrounds', button: 'Buttons', input: 'Inputs',
  slider: 'Sliders', nav: 'Navigation', card: 'Cards', gesture: 'Gestures', loading: 'Loading', text: 'Text'
}
const fonts = { SANS: 'Sans serif', SERIF: 'Serif', ROUND: 'Rounded', GROTESK: 'Grotesk', MONO: 'Monospace' }
const grid = $('.grid')
const search = $('input')
const modal = $('dialog')
const preview = $('#preview')
const theme = $('#theme')
const root = document.documentElement
let catalog, section, current, screen, filter
function setTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light'
  theme.innerHTML = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">' +
    (dark ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>' : '<path d="M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z"/>') + '</svg>'
}
setTheme(matchMedia('(prefers-color-scheme:dark)').matches)
theme.onclick = () => {
  setTheme(root.dataset.theme !== 'dark')
  if (section === 'components') render()
}
function category(item) {
  if (item.colors) return fonts[item.font] || 'Typography'
  if (section === 'systems') return 'Design system'
  return kinds[item.kind] || item.kind || 'Other'
}

// Detached cards do not keep animation timers alive.
const observer = new IntersectionObserver(changes => {
  for (const { target, isIntersecting } of changes) {
    if (isIntersecting && target.isConnected) loadFrame(target)
    else target.replaceChildren()
  }
}, { rootMargin: '120px' })
async function loadFrame(target) {
  const frame = el('iframe')
  const live = target === preview
  frame.setAttribute('sandbox', 'allow-scripts')
  frame.title = target.dataset.name
  if (!live) frame.tabIndex = -1
  target.replaceChildren(frame)
  try {
    const res = await fetch(target.dataset.url)
    if (!res.ok) throw Error('Preview unavailable')
    const source = await res.text()
    const policy = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
    frame.srcdoc = source.replace('<head>', '<head><meta http-equiv="Content-Security-Policy" content="' + policy + '">')
      .replace('<html ', '<html data-theme="' + root.dataset.theme + '" ')
  } catch {
    frame.replaceWith(el('span', 'kind', 'Preview unavailable'))
  }
}
function showVisual(target, item) {
  target.replaceChildren()
  if (item.colors) {
    const c = item.colors
    const sample = el('span', 'specimen')
    sample.style.backgroundColor = c.bg
    sample.style.color = c.text
    sample.style.fontFamily = ({ SERIF: 'Georgia,serif', MONO: 'monospace', ROUND: 'ui-rounded,system-ui', GROTESK: 'Helvetica,Arial,sans-serif' })[item.font] || 'system-ui'
    const strip = el('span')
    for (const role of ['text', 'muted', 'line', 'surface', 'primary', 'accent']) {
      const swatch = el('i')
      swatch.title = c[role]
      swatch.style.backgroundColor = c[role]
      strip.append(swatch)
    }
    const specimen = el('b', '', 'Aa')
    specimen.style.fontWeight = item.weight
    sample.append(specimen, strip)
    target.append(sample)
  } else if (item.url) {
    target.dataset.url = item.url
    target.dataset.name = item.name
    if (target === preview) loadFrame(target)
    else observer.observe(target)
  } else {
    const img = el('img')
    img.alt = item.name
    img.loading = 'lazy'
    img.src = target === preview && item.screens ? item.screens[screen].url : item.thumb
    if (target === preview) img.onclick = () => preview.classList.toggle('zoom')
    target.append(img)
  }
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let stopHover
reduced.addEventListener('change', () => { if (reduced.matches) stopHover?.() })

function enableStack(card, stage, item) {
  const cover = stage.querySelector('img')
  const pages = item.screens.slice(0, 3)
  let timer, request, resize
  function leave() {
    if (stopHover === leave) stopHover = undefined
    clearTimeout(timer)
    request?.abort()
    resize?.disconnect()
    stage.classList.remove('spread')
    stage.querySelectorAll('iframe').forEach(frame => frame.remove())
  }
  async function play(signal) {
    try {
      const response = await fetch(item.live, { signal })
      if (!response.ok) return
      const data = await response.json()
      if (signal.aborted || !stage.isConnected) return
      const [width, height] = data.size.split('x').map(Number)
      const frames = pages.map((_, index) => {
        const frame = el('iframe', 'sheet sheet-' + index)
        frame.setAttribute('sandbox', '')
        frame.tabIndex = -1
        frame.setAttribute('aria-hidden', 'true')
        frame.style.width = width + 'px'
        frame.style.height = height + 'px'
        frame.onload = () => frame.classList.add('painted')
        frame.srcdoc = liveDocument(data, index)
        stage.append(frame)
        return frame
      })
      resize = new ResizeObserver(() => {
        const scale = Math.min(cover.clientWidth / width, cover.clientHeight / height)
        for (const frame of frames) frame.style.setProperty('--fit', scale)
      })
      resize.observe(cover)
    } catch {
      // The static stack is always available if a request is cancelled or offline.
    }
  }
  function enter() {
    if (modal.open || reduced.matches || stage.classList.contains('spread')) return
    stopHover?.()
    stopHover = leave
    if (!cover.classList.contains('sheet')) {
      cover.classList.add('sheet', 'sheet-0')
      pages.slice(1).forEach((page, i) => {
        const img = el('img', 'sheet sheet-' + (i + 1))
        img.alt = ''
        img.src = page.url
        stage.prepend(img)
      })
      stage.getBoundingClientRect()
    }
    stage.classList.add('spread')
    if (item.live) {
      request = new AbortController()
      timer = setTimeout(() => play(request.signal), 220)
    }
  }
  card.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') enter() })
  card.addEventListener('pointerleave', leave)
  card.addEventListener('focus', () => { if (card.matches(':focus-visible')) enter() })
  card.addEventListener('blur', leave)
  card.addEventListener('click', leave)
}

// Show the signed defaults as text. Host CSS and design notes are reference material only.
function styleDetails(item) {
  const box = $('#style-details')
  box.replaceChildren()
  box.hidden = !item.colors
  if (!item.colors) return
  const list = el('dl')
  for (const [role, value] of Object.entries(item.colors)) {
    const dot = el('i')
    dot.style.backgroundColor = value
    const line = el('dd')
    line.append(dot, value)
    list.append(el('dt', '', role), line)
  }
  box.append(list, el('p', '', [fonts[item.font], item.weight, item.radius + 'px radius', 'Shadow ' + item.shadow].join(' · ')))
  for (const [label, text] of [['CSS variables', item.tokens], ['Design checks', item.guidance]]) {
    if (!text) continue
    const details = el('details')
    details.append(el('summary', '', label), el('pre', '', text.replace(/^# [^\n]+\n+/, '')))
    box.append(details)
  }
}

function openItem(item, index = 0) {
  stopHover?.()
  current = item
  screen = index
  $('#item-name').textContent = item.name
  preview.className = ''
  preview.scrollTo(0, 0)
  showVisual(preview, item)
  const pages = item.screens
  $('.paging').hidden = !(pages?.length > 1)
  $('#page').textContent = pages ? (index + 1) + ' / ' + pages.length + ' · ' + pages[index].title : ''
  styleDetails(item)
  $('dialog p').textContent = item.notes || item.description || item.hint
  $('#source').href = 'https://github.com/sunfulin123/design-gallery/' +
    (item.url ? 'blob/main/components/' + item.id + '.html' : 'tree/main/' + section + '/' + item.id)
  if (!modal.open) modal.showModal()
}
function step(by) {
  const n = current?.screens?.length
  if (n > 1) openItem(current, (screen + n + by) % n)
}
$('#prev').onclick = () => step(-1)
$('#next').onclick = () => step(1)
$('.close').onclick = () => modal.close()
modal.onclose = () => { current = null; preview.replaceChildren() }
document.addEventListener('keydown', e => {
  if (modal.open) {
    if (e.key === 'ArrowLeft') step(-1)
    if (e.key === 'ArrowRight') step(1)
  } else if (e.key === '/' && document.activeElement !== search) {
    e.preventDefault()
    search.focus()
  }
})
function render() {
  stopHover?.()
  const query = search.value.toLowerCase().trim()
  const items = catalog[section].filter(e => (!filter || filter === category(e)) &&
    [e.name, e.description, e.notes, category(e)].join(' ').toLowerCase().includes(query))
  observer.disconnect()
  grid.replaceChildren()
  $('#status').textContent = items.length ? '' : 'No matches. Try a shorter search or choose All.'
  for (const item of items) {
    const card = el('button', 'tile')
    const stage = el('span', 'stage ' + (item.kind || ''))
    const info = el('span', 'info')
    const name = el('span', 'name')
    name.append(el('b', '', item.name))
    if (item.screens?.length > 1) name.append(el('small', '', item.screens.length + ' screens'))
    info.append(name, el('span', 'kind', category(item)))
    card.append(stage, info)
    card.onclick = () => openItem(item)
    grid.append(card)
    showVisual(stage, item)
    if (item.screens?.length > 1) enableStack(card, stage, item)
  }
}
function choose(key) {
  section = key
  filter = ''
  search.value = ''
  search.placeholder = 'Search ' + sections[key].toLowerCase()
  for (const btn of document.querySelectorAll('nav button')) btn.setAttribute('aria-pressed', btn.dataset.key === key)
  const filters = $('.filters')
  filters.replaceChildren()
  const categories = [...new Set(catalog[key].map(category))]
  for (const kind of categories.length > 1 ? ['', ...categories] : []) {
    const btn = el('button', '', kind || 'All')
    btn.setAttribute('aria-pressed', !kind)
    btn.onclick = () => {
      filter = kind
      for (const opt of filters.children) opt.setAttribute('aria-pressed', opt === btn)
      render()
    }
    filters.append(btn)
  }
  filters.scrollLeft = 0
  render()
}
try {
  const response = await fetch('./gallery.json', { cache: 'no-cache' })
  catalog = await response.json()
  for (const [key, name] of Object.entries(sections)) {
    const btn = el('button', '', name)
    btn.dataset.key = key
    btn.append(el('small', '', catalog[key].length))
    btn.onclick = () => { location.hash = key }
    $('nav').append(btn)
  }
  $('#release').textContent = 'Studio assets · ' + catalog.version
  search.oninput = render
  window.onhashchange = () => choose(Object.hasOwn(sections, location.hash.slice(1)) ? location.hash.slice(1) : 'templates')
  window.onhashchange()
} catch {
  $('#status').textContent = 'The catalog could not load. Refresh the page to try again.'
}
