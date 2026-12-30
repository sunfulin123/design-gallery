// Ship only the signed files needed by a card. The site turns this data into a
// scriptless, network-isolated document after hover intent.
const sizes = {
  app: '390x844', miniprogram: '375x812', tablet: '820x1180', embedded: '800x480',
  poster: '1080x1350', slides: '1280x720', email: '640x960', resume: '794x1123',
  document: '794x1123', bigscreen: '1920x1080', diagram: '1600x1000'
}

export function hoverPreview(entry, checked) {
  if (!entry.motion || entry.screens.length < 2) return
  const pages = entry.screens.slice(0, 3).map(s => s.file)
  const files = {}
  for (const file of entry.files) {
    if (!pages.includes(file.p) && !/\.(css|webp|svg|png|jpe?g)$/.test(file.p)) continue
    const data = checked(entry.pack.path + file.p, file)
    const ext = file.p.split('.').pop()
    const mime = { svg: 'svg+xml', webp: 'webp', png: 'png', jpg: 'jpeg', jpeg: 'jpeg' }[ext]
    files[file.p] = mime ? 'data:image/' + mime + ';base64,' + data.toString('base64') : data.toString()
  }
  if (pages.some(page => !files[page])) throw Error('Missing live screen in ' + entry.id)
  return { pages, files, size: entry.size || sizes[entry.kind] || '1280x800' }
}
