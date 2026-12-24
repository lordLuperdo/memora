// Originales del catálogo de Velas.Memora, convertidos a WebP.
// Cada ficha conserva su composición. El encuadre solo se aplica en pantalla.
const sheets = import.meta.glob('/assets/catalogo/*.webp', {
  eager: true, query: '?url', import: 'default'
}) as Record<string, string>

export function sheetKey(key: string) {
  if (key.startsWith('geometrica-')) return 'geometricas'
  if (key.startsWith('vaso-')) return 'vasos'
  if (key === 'oso-floral' || key === 'oso-corazon') return 'osos'
  return key
}

export function catalogPhoto(key: string) {
  return sheets['/assets/catalogo/' + sheetKey(key) + '.webp'] || ''
}

// Izquierda, arriba y lado del recuadro como porcentajes del ancho de la ficha.
type Frame = [number, number, number]
const frames: Record<string, Frame> = {
  'arbol-floral': [11, 17, 61],
  'arbol-navidad': [3, 5, 59],
  'balon-futbol': [7, 23, 55],
  'bouquet-azul-navideno': [6, 10, 61],
  'bouquet-mediano-blanco': [6, 8, 61],
  'bouquet-mediano-floral': [1, 9, 66],
  'bouquet-mediano-lila': [0.7, 4, 66],
  'bouquet-mediano-rojo': [2, 10, 65],
  'bouquet-mini-rojo': [1, 8, 66],
  'bouquet-rojo-navideno': [5, 14, 60],
  'burbujas-mediana': [16, 23, 55],
  'burbujas-redondo': [16, 24, 53],
  'caja-rosas': [16, 20, 55],
  'calabaza-halloween': [11, 14, 50],
  'calcetin-navidad': [6.5, 13.2, 51.5],
  'casa-pesebre': [8, 18, 61],
  'catalogo-angel-de-alas-abiertas': [12, 12, 53],
  'catalogo-bouquet-amanecer': [10, 12, 57],
  'catalogo-bouquet-canasta-floral': [4, 9, 60],
  'catalogo-bouquet-florero-floral-largo': [6, 10, 58],
  'catalogo-bouquet-grande-azul': [2, 9, 65],
  'catalogo-bouquet-grande-negro': [1, 11, 65],
  'catalogo-bouquet-grande-rosa': [1, 10, 66],
  'catalogo-bouquet-mini-floral': [4, 12, 62],
  'catalogo-bouquet-pequeno-rosa': [2, 10, 64],
  'catalogo-bouquet-pequeno-verde': [1, 9, 66],
  'catalogo-bouquet-primaveral-amarillo': [2.5, 8, 65],
  'catalogo-buho-leyendo': [23, 24, 51],
  'catalogo-caja-de-velas-de-peticion': [3, 10, 62],
  'catalogo-corazon-de-margarita': [19, 31, 31],
  'catalogo-corazon-tejido-grande': [9, 8, 56],
  'catalogo-corazon-tejido-pequeno': [14, 16, 49],
  'catalogo-corazones-con-rosas': [9, 12, 55],
  'catalogo-figura-de-flor-o-mariposa': [2, 5, 64],
  'catalogo-figura-de-flor-u-hojas': [1, 1, 63],
  'catalogo-figura-de-frutas': [3, 8, 60],
  'catalogo-flor-de-margarita': [4, 4, 57],
  'catalogo-flor-de-peonia': [12, 15, 51],
  'catalogo-flor-de-rosa-o-peonia': [2, 3, 66],
  'catalogo-jardin-de-suculentas-con-base-redonda': [4, 9, 61],
  'catalogo-margaritas-triple': [10, 11, 55],
  'catalogo-mini-flor-de-peonia': [20, 31, 27],
  'catalogo-set-gnomo-timido-navideno': [6, 16, 57],
  'catalogo-set-papa-noel-manzana-navideno': [7, 15, 57],
  'catalogo-set-papa-noel-regalos-navideno': [6, 16, 58],
  'catalogo-set-virgen-de-guadalupe-con-figura': [10, 11, 57],
  'catalogo-set-virgen-de-guadalupe-con-flores': [10, 12, 56],
  'catalogo-suculentas-pequenas': [4, 5, 61],
  'catalogo-tableta-aromatizada': [10, 11, 57],
  'catalogo-vela-en-envase-corazon-con-figura': [10, 14, 54],
  'catalogo-vela-en-envase-grande-con-figura': [8, 11, 56],
  'catalogo-vela-en-envase-mini-con-flor': [10, 14, 54],
  'catalogo-vela-en-envase-super-grande-con-figura': [12, 12, 54],
  'catalogo-vela-en-frasco-de-metal-blanco': [13, 9, 53],
  'catalogo-vela-en-frasco-de-metal-estampado': [8, 10, 55],
  'catalogo-vela-en-frasco-de-metal-negro': [4, 1, 60],
  'catalogo-virgen-de-guadalupe': [10, 12, 55],
  'catalogo-virgen-maria-pequena': [4, 25, 49],
  'cesta-hortensia': [0, 7, 72],
  'cilindro-burbujas': [10.3, 18.8, 62.8],
  'cilindro-corazones': [19, 20, 55],
  'corazones-apilados': [17, 14, 55],
  'cubo-burbujas': [10, 9, 50],
  'cubo-flores': [20, 27, 50],
  'flor-loto': [14, 25, 55],
  'frangipani-triple': [1, 7, 69],
  'geometricas': [7, 19, 65],
  'gnomo-regalos': [1, 2, 67],
  'gnomo-timido': [1, 2, 67],
  'jardin-suculentas': [0, 9, 72],
  'oso-globos': [3, 4, 68],
  'osos': [1, 2, 74],
  'ovejita-corbatin': [9, 10, 58],
  'papa-noel-manzana': [5, 6, 63],
  'pastel-crema': [20, 25, 52],
  'ramo-margarita-girasol': [13, 17, 59],
  'ramo-peonias': [1, 3, 70],
  'ramo-tulipanes-grande': [13, 19, 59],
  'ramo-tulipanes': [10, 19, 60],
  'sagrada-familia-catolica': [14, 22, 55],
  'sagrada-familia-doble': [11, 16, 60],
  'vasos': [0.6, 6.2, 98.8],
  'virgen-con-nino': [10, 16, 62],
  'virgen-rezando': [8, 13, 64],

  // Detalles de los modelos que comparten una misma ficha.
  'geometrica-flor-alta': [9, 32, 28],
  'geometrica-flor-mediana': [22.5, 36, 29],
  'geometrica-luna-alta': [34, 26, 33],
  'geometrica-estrella-alta': [50, 34, 23],
  'geometrica-estrella-baja': [6, 113.5, 24],
  'geometrica-piramide': [25, 60, 23],
  'geometrica-cristal': [37, 113.5, 24],
  'geometrica-luna-baja': [49, 52, 27],
  'oso-corazon': [67, 106.8, 28],
  'oso-floral': [3.4, 106.9, 28],
  'vaso-grande': [2, 63.3, 35.3],
  'vaso-mediano': [30.5, 71, 27.8],
  'vaso-pequeno': [54, 76, 23],
  'vaso-mini': [77.8, 78.5, 20.3],
}

const byUrl = new Map<string, Frame>()
for (const [key, frame] of Object.entries(frames)) {
  if (sheetKey(key) === key && catalogPhoto(key)) byUrl.set(catalogPhoto(key), frame)
}

export function photoStyle(url: string, variant?: string) {
  const frame = variant && catalogPhoto(variant) === url ? frames[variant] : byUrl.get(url)
  if (!frame) return
  const [x, y, size] = frame
  return {
    width: (10000 / size) + '%',
    left: (-100 * x / size) + '%',
    top: (-100 * y / size) + '%'
  }
}
