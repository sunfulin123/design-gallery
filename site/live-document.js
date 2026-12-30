/** Resolve signed preview assets inside a network-isolated, scriptless frame. */
export function liveDocument({ files, pages }, index) {
  const lookup = path => files[path.replace(/^\.\//, '')]
  const policy = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
  const csp = '<meta http-equiv="Content-Security-Policy" content="' + policy + '">'
  const sprites = new Set()
  const html = files[pages[index]]
    .replace(/<head\b[^>]*>/i, tag => tag + csp)
    .replace(/<link\b[^>]*href=["']([^"']+\.css)["'][^>]*>/gi, (_, path) => '<style>' + (lookup(path) || '') + '</style>')
    // Base64 URLs need no quotes. Quoting here would close an inline style attribute.
    .replace(/url\(\s*['"]?([^'")]+\.(?:webp|svg|png|jpe?g))['"]?\s*\)/gi, (raw, path) => lookup(path) ? 'url(' + lookup(path) + ')' : raw)
    .replace(/\b(src|srcset|href)=["']([^"']+\.(?:webp|svg|png|jpe?g))["']/gi, (raw, attr, path) => lookup(path) ? attr + '="' + lookup(path) + '"' : raw)
    .replace(/\bhref=["']([^"']+\.svg)#([\w-]+)["']/gi, (raw, path, id) => {
      if (!lookup(path)) return raw
      sprites.add(lookup(path))
      return 'href="#' + id + '"'
    })
  if (!sprites.size) return html
  // External SVG fragments cannot load in an opaque sandbox. Keep their symbols local.
  const symbols = [...sprites].flatMap(uri => {
    const svg = new TextDecoder().decode(Uint8Array.from(atob(uri.split(',')[1]), c => c.charCodeAt(0)))
    return svg.match(/<symbol\b[^>]*>[\s\S]*?<\/symbol>/gi) || []
  })
  return html.replace(/<\/body>/i, () => '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' + symbols.join('') + '</svg></body>')
}
