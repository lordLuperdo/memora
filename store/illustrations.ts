const shapes: Record<string, string> = {
  'arbol-navidad': `
    <rect x="134" y="199" width="52" height="60" rx="10" fill="#bf8565"/>
    <path d="M160 54 Q158 54 108 121 Q95 140 126 136 L86 178 Q72 196 111 190 L67 234 Q52 257 160 248 Q268 257 253 234 L209 190 Q248 196 234 178 L194 136 Q225 140 212 121 Q162 54 160 54Z"/>
    <path d="M126 136 Q160 146 194 136 M111 190 Q160 207 209 190" fill="none" stroke="#fff" opacity=".55" stroke-width="5"/>
    <g fill="#f8d898"><circle cx="154" cy="107" r="6"/><circle cx="134" cy="163" r="6"/><circle cx="185" cy="175" r="6"/><circle cx="164" cy="223" r="6"/><circle cx="109" cy="227" r="6"/><circle cx="214" cy="216" r="6"/></g>`,
  'calcetin-navidad': `
    <path d="M107 88H213V202Q213 252 164 252H87Q30 245 67 199L107 169Z"/>
    <g fill="#fff6de"><rect x="93" y="57" width="134" height="50" rx="17"/>
    <path d="M172 251Q167 215 213 203Q215 242 172 251 M69 197Q111 206 102 252H85Q32 241 69 197"/></g>
    <path d="M160 118V174 M135 132L185 160 M135 160L185 132" fill="none" stroke="#fff6de" stroke-width="6" stroke-linecap="round"/>`,
  'casa-pesebre': `
    <path d="M65 141L160 55L255 141V250H65Z"/>
    <path d="M48 147L160 49L272 147" stroke="#bc8253" fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M95 250V182A65 65 0 0 1 225 182V250Z" fill="#ad7359"/>
    <g fill="#ffe9be"><circle cx="131" cy="169" r="15"/><circle cx="190" cy="161" r="15"/>
    <path d="M108 238Q104 138 159 221Q211 124 213 238Z"/>
    <path d="M160 76L166 90L181 91L170 101L173 116L160 108L147 116L150 101L139 91L154 90Z"/></g>
    <ellipse cx="160" cy="224" rx="30" ry="14" fill="#c89062"/><circle cx="160" cy="209" r="11" fill="#fff4d8"/>`
}

// Only used for models without a product photo.
export function illustratedCandle(slug: string, color: string) {
  if (!Object.hasOwn(shapes, slug)) return
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
    <defs><linearGradient id="wax"><stop stop-color="${color}"/><stop offset=".36" stop-color="white" stop-opacity=".55"/><stop offset=".8" stop-color="${color}"/><stop offset="1" stop-color="#885040" stop-opacity=".4"/></linearGradient></defs>
    <rect width="320" height="320" fill="#faf2e9"/>
    <circle cx="160" cy="161" r="128" fill="#fffaf4"/>
    <ellipse cx="160" cy="255" rx="107" ry="10" fill="#844224" opacity=".14"/>
    <path d="M160 60Q156 45 162 37" fill="none" stroke="#826955" stroke-width="4" stroke-linecap="round"/>
    <g fill="${color}" stroke="#72452e" stroke-opacity=".18">${shapes[slug]}</g>
    <g fill="url(#wax)" opacity=".48">${shapes[slug]}</g>
    <text x="160" y="293" text-anchor="middle" font-family="sans-serif" fill="#715647" font-size="11">Ilustración de referencia</text>
  </svg>`
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}
