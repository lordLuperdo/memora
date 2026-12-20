import { defineStore, storeToRefs } from 'file://C:/Users/ACER/Documents/yo/memora/node_modules/pinia/dist/pinia.prod.cjs';
import __nuxt_component_1 from './index-Duaa7-Ao.mjs';
import { defineComponent, ref, unref, useSSRContext } from 'file://C:/Users/ACER/Documents/yo/memora/node_modules/vue/index.mjs';
import { ssrRenderComponent, ssrRenderTeleport, ssrRenderList, ssrRenderAttr, ssrInterpolate } from 'file://C:/Users/ACER/Documents/yo/memora/node_modules/vue/server-renderer/index.mjs';

const useEssenceStore = defineStore("memora-essences", {
  state: () => ({
    essences: [
      { id: "florales", nombre: "Florales", icono: "\u{1F338}", descripcion: "Delicadas y rom\xE1nticas.", color: "#B287A3" },
      { id: "citricas", nombre: "C\xEDtricas", icono: "\u{1F34B}", descripcion: "Frescas y revitalizantes.", color: "#DEAC23" },
      { id: "frutales", nombre: "Frutales", icono: "\u{1F353}", descripcion: "Dulces y envolventes.", color: "#D17A68" },
      { id: "amaderables", nombre: "Amaderables", icono: "\u{1FAB5}", descripcion: "C\xE1lidas y sofisticadas.", color: "#996441" }
    ]
  })
});
const shapes = {
  "arbol-navidad": `
    <rect x="134" y="199" width="52" height="60" rx="10" fill="#bf8565"/>
    <path d="M160 54 Q158 54 108 121 Q95 140 126 136 L86 178 Q72 196 111 190 L67 234 Q52 257 160 248 Q268 257 253 234 L209 190 Q248 196 234 178 L194 136 Q225 140 212 121 Q162 54 160 54Z"/>
    <path d="M126 136 Q160 146 194 136 M111 190 Q160 207 209 190" fill="none" stroke="#fff" opacity=".55" stroke-width="5"/>
    <g fill="#f8d898"><circle cx="154" cy="107" r="6"/><circle cx="134" cy="163" r="6"/><circle cx="185" cy="175" r="6"/><circle cx="164" cy="223" r="6"/><circle cx="109" cy="227" r="6"/><circle cx="214" cy="216" r="6"/></g>`,
  "calcetin-navidad": `
    <path d="M107 88H213V202Q213 252 164 252H87Q30 245 67 199L107 169Z"/>
    <g fill="#fff6de"><rect x="93" y="57" width="134" height="50" rx="17"/>
    <path d="M172 251Q167 215 213 203Q215 242 172 251 M69 197Q111 206 102 252H85Q32 241 69 197"/></g>
    <path d="M160 118V174 M135 132L185 160 M135 160L185 132" fill="none" stroke="#fff6de" stroke-width="6" stroke-linecap="round"/>`,
  "casa-pesebre": `
    <path d="M65 141L160 55L255 141V250H65Z"/>
    <path d="M48 147L160 49L272 147" stroke="#bc8253" fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M95 250V182A65 65 0 0 1 225 182V250Z" fill="#ad7359"/>
    <g fill="#ffe9be"><circle cx="131" cy="169" r="15"/><circle cx="190" cy="161" r="15"/>
    <path d="M108 238Q104 138 159 221Q211 124 213 238Z"/>
    <path d="M160 76L166 90L181 91L170 101L173 116L160 108L147 116L150 101L139 91L154 90Z"/></g>
    <ellipse cx="160" cy="224" rx="30" ry="14" fill="#c89062"/><circle cx="160" cy="209" r="11" fill="#fff4d8"/>`
};
function illustratedCandle(slug, color) {
  if (!Object.hasOwn(shapes, slug)) return;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
    <defs><linearGradient id="wax"><stop stop-color="${color}"/><stop offset=".36" stop-color="white" stop-opacity=".55"/><stop offset=".8" stop-color="${color}"/><stop offset="1" stop-color="#885040" stop-opacity=".4"/></linearGradient></defs>
    <rect width="320" height="320" fill="#faf2e9"/>
    <circle cx="160" cy="161" r="128" fill="#fffaf4"/>
    <ellipse cx="160" cy="255" rx="107" ry="10" fill="#844224" opacity=".14"/>
    <path d="M160 60Q156 45 162 37" fill="none" stroke="#826955" stroke-width="4" stroke-linecap="round"/>
    <g fill="${color}" stroke="#72452e" stroke-opacity=".18">${shapes[slug]}</g>
    <g fill="url(#wax)" opacity=".48">${shapes[slug]}</g>
    <text x="160" y="293" text-anchor="middle" font-family="sans-serif" fill="#715647" font-size="11">Ilustraci\xF3n de referencia</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
const candleModels = [
  {
    "name": "Quemador cl\xE1sico",
    "slug": "quemador-clasico",
    "price": null
  },
  {
    "name": "Cilindro de burbujas",
    "slug": "cilindro-burbujas",
    "price": 42e3
  },
  {
    "name": "Quemador curvo",
    "slug": "quemador-curvo",
    "price": null
  },
  {
    "name": "San Valent\xEDn corazones",
    "slug": "cilindro-corazones",
    "price": 22e3
  },
  {
    "name": "\xC1rbol de flor de cerezo",
    "slug": "arbol-floral",
    "price": 23e3
  },
  {
    "name": "Quemador cuadrado",
    "slug": "quemador-cuadrado",
    "price": null
  },
  {
    "name": "Burbujas cuadrada mini",
    "slug": "cubo-burbujas",
    "price": 18e3
  },
  {
    "name": "Caja de rosas",
    "slug": "caja-rosas",
    "price": 22e3
  },
  {
    "name": "Oso floral con mo\xF1o",
    "slug": "oso-floral",
    "price": 19e3
  },
  {
    "name": "Margaritas c\xFAbicas",
    "slug": "cubo-flores",
    "price": 22e3
  },
  {
    "name": "Virgen con Ni\xF1o",
    "slug": "virgen-con-nino",
    "price": 75e3
  },
  {
    "name": "Sagrada Familia doble",
    "slug": "sagrada-familia-doble",
    "price": 4e4
  },
  {
    "name": "Sagrada Familia cat\xF3lica",
    "slug": "sagrada-familia-catolica",
    "price": 21e3
  },
  {
    "name": "Ramo margarita girasol",
    "slug": "ramo-margarita-girasol",
    "price": 15e3
  },
  {
    "name": "Ramo de tulipanes",
    "slug": "ramo-tulipanes",
    "price": 11e3
  },
  {
    "name": "Ramo de tulipanes grande",
    "slug": "ramo-tulipanes-grande",
    "price": 22e3
  },
  {
    "name": "Pastel de crema",
    "slug": "pastel-crema",
    "price": 12e3
  },
  {
    "name": "Corazones apilados",
    "slug": "corazones-apilados",
    "price": 12e3
  },
  {
    "name": "Flor de loto",
    "slug": "flor-loto",
    "price": 23e3
  },
  {
    "name": "Burbujas redondo",
    "slug": "burbujas-redondo",
    "price": 28e3
  },
  {
    "name": "Burbujas cuadrada",
    "slug": "burbujas-mediana",
    "price": 33e3
  },
  {
    "name": "Virgen Mar\xEDa rezando",
    "slug": "virgen-rezando",
    "price": 13e3
  },
  {
    "name": "Ovejita con corbat\xEDn",
    "slug": "ovejita-corbatin",
    "price": 18e3
  },
  {
    "name": "Oso floral con coraz\xF3n",
    "slug": "oso-corazon",
    "price": 19e3
  },
  {
    "name": "Oso con globos",
    "slug": "oso-globos",
    "price": 12e3
  },
  {
    "name": "Bal\xF3n de f\xFAtbol",
    "slug": "balon-futbol",
    "price": 12e3
  },
  {
    "name": "Jard\xEDn de suculentas con base ovalada",
    "slug": "jardin-suculentas",
    "price": 35e3
  },
  {
    "name": "Ramo de peon\xEDas",
    "slug": "ramo-peonias",
    "price": 45e3
  },
  { name: "\xC1rbol de Navidad", slug: "arbol-navidad", price: 12e3 },
  { name: "Calcet\xEDn navide\xF1o", slug: "calcetin-navidad", price: 15e3 },
  { name: "Casa pesebre", slug: "casa-pesebre", price: 4e4 },
  {
    "name": "Pap\xE1 Noel manzana",
    "slug": "papa-noel-manzana",
    "price": 42e3
  },
  {
    "name": "Gnomo t\xEDmido",
    "slug": "gnomo-timido",
    "price": 4e4
  },
  {
    "name": "Pap\xE1 Noel regalos",
    "slug": "gnomo-regalos",
    "price": 4e4
  },
  {
    "name": "Cesta de hortensia",
    "slug": "cesta-hortensia",
    "price": 42e3
  },
  {
    "name": "Calabaza Halloween",
    "slug": "calabaza-halloween",
    "price": 16e3
  },
  {
    "name": "Flor de frangipani triple",
    "slug": "frangipani-triple",
    "price": 6e3,
    "note": "Decoraci\xF3n aromatizada sin mecha."
  },
  {
    "name": "Geom\xE9trica flor alta",
    "slug": "geometrica-flor-alta",
    "price": 21e3
  },
  {
    "name": "Geom\xE9trica flor mediana",
    "slug": "geometrica-flor-mediana",
    "price": 21e3
  },
  {
    "name": "Geom\xE9trica luna alta",
    "slug": "geometrica-luna-alta",
    "price": 21e3
  },
  {
    "name": "Geom\xE9trica estrella alta",
    "slug": "geometrica-estrella-alta",
    "price": 21e3
  },
  {
    "name": "Geom\xE9trica estrella baja",
    "slug": "geometrica-estrella-baja",
    "price": 21e3
  },
  {
    "name": "Geom\xE9trica pir\xE1mide",
    "slug": "geometrica-piramide",
    "price": 21e3
  },
  {
    "name": "Geom\xE9trica cristal",
    "slug": "geometrica-cristal",
    "price": 21e3
  },
  {
    "name": "Geom\xE9trica luna baja",
    "slug": "geometrica-luna-baja",
    "price": 21e3
  },
  {
    "name": "Vaso grande \xB7 5,5 \xD7 6 cm",
    "slug": "vaso-grande",
    "price": 2e4
  },
  {
    "name": "Vaso mediano \xB7 4,5 \xD7 4 cm",
    "slug": "vaso-mediano",
    "price": 10500
  },
  {
    "name": "Vaso peque\xF1o \xB7 4 \xD7 2,5 cm",
    "slug": "vaso-pequeno",
    "price": 6e3
  },
  {
    "name": "Vaso mini \xB7 3,5 \xD7 1,8 cm",
    "slug": "vaso-mini",
    "price": 4e3
  }
];
const candleColors = [
  {
    "name": "Rosa",
    "slug": "rosa",
    "value": "#f4b4a8"
  },
  {
    "name": "Verde",
    "slug": "verde",
    "value": "#8faf72"
  },
  {
    "name": "Crema",
    "slug": "crema",
    "value": "#f7d99e"
  },
  {
    "name": "Azul",
    "slug": "azul",
    "value": "#9fc9dc"
  },
  {
    "name": "Rojo",
    "slug": "rojo",
    "value": "#d43f3a"
  },
  {
    "name": "Naranja",
    "slug": "naranja",
    "value": "#ef9848"
  }
];
const candleImage = (modelSlug, colorSlug) => {
  var _a, _b, _c;
  return (_c = illustratedCandle(modelSlug, (_b = (_a = candleColors.find((c) => c.slug === colorSlug)) == null ? void 0 : _a.value) != null ? _b : "#f7d99e")) != null ? _c : `/images/velas/vela${modelSlug}${colorSlug}.png`;
};
const formatCandlePrice = (price) => new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0
}).format(price);
const groups = {
  Navide\u00F1as: /^(papa-noel-|gnomo-|arbol-navidad|calcetin-navidad|casa-pesebre)/,
  Florales: /^(arbol-floral|caja-rosas|oso-floral|cubo-flores|ramo-|flor-|jardin-|cesta-|frangipani-|geometrica-flor)/,
  Geom\u00E9tricas: /^(geometrica-|cilindro-|cubo-|burbujas-)/,
  Corazones: /corazon/,
  Religiosas: /^(virgen-|sagrada-familia-|casa-pesebre)/,
  Figuras: /^(oso-|ovejita-|pastel-|balon-|calabaza-|gnomo-|papa-noel-)/,
  Vasos: /^vaso-/,
  Quemadores: /^quemador-/
};
const shapeGroups = { Todas: candleModels };
for (const [name, pattern] of Object.entries(groups)) {
  shapeGroups[name] = candleModels.filter((model) => pattern.test(model.slug));
}
const UseDataEstore = defineStore("memora-cart", {
  state: () => ({
    carrito: []
  }),
  getters: {
    ventaTotal: (state) => state.carrito.reduce((total, item) => total + item.precio * item.cantidad, 0),
    totalProductos: (state) => state.carrito.reduce((total, item) => total + item.cantidad, 0)
  },
  actions: {
    agregarAlCarrito(producto, cantidad = 1) {
      const itemExistente = this.carrito.find((item) => item.id === producto.id);
      if (itemExistente) {
        itemExistente.cantidad += cantidad;
        return;
      }
      this.carrito.push({
        ...producto,
        cantidad
      });
    },
    eliminarDelCarrito(id) {
      this.carrito = this.carrito.filter((item) => item.id !== id);
    },
    actualizarCantidad(id, cantidad) {
      const item = this.carrito.find((producto) => producto.id === id);
      if (!item) return;
      item.cantidad = Math.max(1, cantidad);
    },
    vaciarCarrito() {
      this.carrito = [];
    }
  }
});
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "FloatingCartPopup",
  __ssrInlineRender: true,
  setup(__props) {
    const store = UseDataEstore();
    const { carrito, totalProductos, ventaTotal } = storeToRefs(store);
    const isOpen = ref(false);
    const money = (value) => new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(value);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      _push(`<!--[--><div class="fixed right-4 top-4 z-50 md:right-8 md:top-6"><button class="relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-memora-mist bg-memora-violet text-white shadow-soft drop-shadow-md" aria-label="Carrito">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "ph:shopping-cart-simple-bold",
        class: "h-6 w-6"
      }, null, _parent));
      if (unref(totalProductos)) {
        _push(`<span class="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-red-500"></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</button></div>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (unref(isOpen)) {
          _push2(`<div class="fixed inset-0 z-[100] flex items-center justify-center bg-memora-ink/35 backdrop-blur-sm"><section class="relative flex h-[60vh] w-[70vw] flex-col overflow-hidden rounded-2xl bg-memora-violet p-5 text-white shadow-soft md:h-[65vh] md:w-[65vw] md:p-8 lg:w-[55vw] xl:max-w-[900px]"><button class="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-memora-violet" aria-label="Cerrar carrito">`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "ph:x-bold",
            class: "h-5 w-5"
          }, null, _parent));
          _push2(`</button>`);
          if (!unref(carrito).length) {
            _push2(`<div class="flex flex-1 flex-col items-center justify-center text-center"><div class="relative flex h-36 w-36 items-center justify-center rounded-full bg-white/15"><div class="flex h-24 w-24 items-center justify-center rounded-full bg-white text-memora-violet shadow-soft">`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "ph:shopping-bag-open-duotone",
              class: "h-14 w-14"
            }, null, _parent));
            _push2(`</div>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "ph:sparkle-fill",
              class: "absolute -right-1 top-5 h-7 w-7 text-memora-blush"
            }, null, _parent));
            _push2(ssrRenderComponent(_component_Icon, {
              name: "ph:sparkle-fill",
              class: "absolute bottom-5 left-0 h-5 w-5 text-memora-mist"
            }, null, _parent));
            _push2(`</div><p class="mt-6 text-3xl font-semibold text-white">Carrito vac\xEDo</p></div>`);
          } else {
            _push2(`<div class="flex min-h-0 flex-1 flex-col"><h2 class="pr-14 text-3xl font-semibold">Tu carrito</h2><div class="mt-5 min-h-0 flex-1 space-y-3 overflow-y-auto pr-2"><!--[-->`);
            ssrRenderList(unref(carrito), (item) => {
              _push2(`<article class="rounded-lg bg-white/95 p-3 text-memora-ink"><div class="grid grid-cols-[76px_1fr_auto] items-center gap-3"><div class="flex h-[68px] w-[68px] items-center justify-center overflow-hidden rounded-lg bg-memora-mist">`);
              if (item.imagen) {
                _push2(`<img${ssrRenderAttr("src", item.imagen)}${ssrRenderAttr("alt", item.nombre)} class="h-full w-full object-cover">`);
              } else {
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "ph:flame-duotone",
                  class: "h-8 w-8 text-memora-violet"
                }, null, _parent));
              }
              _push2(`</div><div class="min-w-0"><p class="truncate text-base font-bold">${ssrInterpolate(item.nombre)}</p>`);
              if (item.opciones) {
                _push2(`<div class="mt-1.5 flex flex-wrap gap-1.5"><span class="rounded-full bg-[#F8D9DF] px-2.5 py-1 text-sm text-[#794052]">${ssrInterpolate(item.opciones.color)}</span><span class="rounded-full bg-[#DDEED8] px-2.5 py-1 text-sm text-[#3F6543]">${ssrInterpolate(item.opciones.forma)}</span></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<p class="text-sm text-memora-deep/70">${ssrInterpolate(item.cantidad)} x ${ssrInterpolate(money(item.precio))}</p></div><button class="text-memora-violet" aria-label="Eliminar">`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "ph:x-circle",
                class: "h-6 w-6"
              }, null, _parent));
              _push2(`</button></div></article>`);
            });
            _push2(`<!--]--></div><div class="mt-5 flex items-center justify-between border-t border-white/30 pt-4 text-xl font-bold"><span>Total</span><span>${ssrInterpolate(money(unref(ventaTotal)))}</span></div><button class="mt-4 w-full rounded-lg bg-white px-4 py-3 text-lg font-bold text-memora-violet"> Confirmar compra </button></div>`);
          }
          _push2(`</section></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/elements/FloatingCartPopup.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { UseDataEstore as U, _sfc_main as _, candleImage as a, candleColors as b, candleModels as c, formatCandlePrice as f, shapeGroups as s, useEssenceStore as u };
//# sourceMappingURL=FloatingCartPopup-DdBSUtMR.mjs.map
