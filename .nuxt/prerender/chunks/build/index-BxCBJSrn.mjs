import { b as buildAssetsURL } from '../_/nitro.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-C3CaTRDL.mjs';
import { defineComponent, mergeProps, withCtx, createTextVNode, unref, ref, computed, watch, useSSRContext } from 'file://C:/Users/ACER/Documents/yo/memora/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderAttr, ssrRenderStyle, ssrRenderClass } from 'file://C:/Users/ACER/Documents/yo/memora/node_modules/vue/server-renderer/index.mjs';
import { u as useEssenceStore, F as FloatingCartPopup, U as UseDataEstore, _ as _sfc_main$1$1, c as catalogPhoto, s as shapeGroups, a as christmasColor, f as formatCandlePrice, b as candleModels, d as sheetKey } from './FloatingCartPopup-CrE1gPIC.mjs';
import { storeToRefs } from 'file://C:/Users/ACER/Documents/yo/memora/node_modules/pinia/dist/pinia.prod.cjs';
import __nuxt_component_1 from './index-O06N31CU.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/h3/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/ufo/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/destr/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/hookable/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/ofetch/dist/node.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/node-mock-http/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/klona/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/defu/dist/defu.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/scule/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/radix3/dist/index.mjs';
import 'node:fs';
import 'node:url';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/pathe/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/@iconify/utils/lib/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/ohash/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/consola/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/unstorage/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/unstorage/drivers/fs.mjs';
import 'file:///C:/Users/ACER/Documents/yo/memora/node_modules/@nuxt/nitro-server/dist/runtime/utils/cache-driver.js';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/unstorage/drivers/fs-lite.mjs';
import './server.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/unctx/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/vue-router/vue-router.node.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/@iconify/vue/dist/iconify.mjs';
import '../_/renderer.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/unhead/dist/server.mjs';
import 'node:async_hooks';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/devalue/index.js';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/unhead/dist/plugins.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/unhead/dist/utils.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/@iconify/utils/lib/css/icon.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/perfect-debounce/dist/index.mjs';

const bouquets = [
  { id: "bouquet-mini-rojo", nombre: "Bouquet Mini Rojo", descripcion: "Un peque\xF1o detalle con cinco flores aromatizadas.", precio: 3e4, imagen: catalogPhoto("bouquet-mini-rojo") },
  { id: "bouquet-mediano-rojo", nombre: "Bouquet Mediano Rojo", descripcion: "Una flor grande y cuatro medianas para regalar con amor.", precio: 55e3, imagen: catalogPhoto("bouquet-mediano-rojo") },
  { id: "bouquet-mediano-lila", nombre: "Bouquet Mediano Lila", descripcion: "Cinco flores medianas y cuatro peque\xF1as en tonos lila.", precio: 7e4, imagen: catalogPhoto("bouquet-mediano-lila") },
  { id: "bouquet-mediano-blanco", nombre: "Bouquet Mediano Blanco", descripcion: "Una flor grande y ocho medianas aromatizadas.", precio: 9e4, imagen: catalogPhoto("bouquet-mediano-blanco") },
  { id: "bouquet-mediano-floral", nombre: "Bouquet Mediano Floral", descripcion: "Un arreglo de una flor grande y siete medianas.", precio: 9e4, imagen: catalogPhoto("bouquet-mediano-floral") },
  { id: "bouquet-rojo-navideno", nombre: "Bouquet Rojo Navide\xF1o", descripcion: "Una flor grande y cinco peque\xF1as con esp\xEDritu navide\xF1o.", precio: 6e4, imagen: catalogPhoto("bouquet-rojo-navideno") },
  { id: "bouquet-azul-navideno", nombre: "Bouquet Azul Navide\xF1o", descripcion: "Una flor mediana y seis peque\xF1as para celebrar y regalar.", precio: 5e4, imagen: catalogPhoto("bouquet-azul-navideno") }
];
function product(categoria, nombre, precio, descripcion = "") {
  const id = "catalogo-" + nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return { id, nombre, precio, descripcion, categoria, imagen: catalogPhoto(id) };
}
const specials = [
  product("Navide\xF1as", "Set Pap\xE1 Noel regalos navide\xF1o", 65e3, "Con base de cer\xE1mica y empaque."),
  product("Navide\xF1as", "Set Pap\xE1 Noel manzana navide\xF1o", 75e3, "Con base de cer\xE1mica y empaque."),
  product("Navide\xF1as", "Set Gnomo t\xEDmido navide\xF1o", 65e3, "Con base de cer\xE1mica y empaque."),
  product("Bouquets", "Bouquet primaveral amarillo", 2e5, "Con base de cart\xF3n."),
  product("Bouquets", "Bouquet canasta floral", 16e4, "Canasta blanca peque\xF1a."),
  product("Bouquets", "Bouquet mini floral", 3e4, "Seis flores en canasta de cemento."),
  product("Bouquets", "Bouquet Amanecer", 55e3, "Seis flores con base de cemento."),
  product("Bouquets", "Bouquet florero floral largo", 115e3, "Siete flores grandes en florero de cer\xE1mica."),
  product("Bouquets", "Bouquet peque\xF1o verde", 45e3, "Una flor grande y seis peque\xF1as."),
  product("Bouquets", "Bouquet peque\xF1o rosa", 5e4, "Una flor grande y seis peque\xF1as."),
  product("Bouquets", "Bouquet grande rosa", 95e3, "Cuatro flores grandes y cinco peque\xF1as."),
  product("Bouquets", "Bouquet grande negro", 95e3, "Cinco flores grandes y cuatro medianas."),
  product("Bouquets", "Bouquet grande azul", 11e4, "Una flor grande y quince peque\xF1as."),
  product("Religiosas", "Virgen Mar\xEDa peque\xF1a", 18e3),
  product("Religiosas", "\xC1ngel de alas abiertas", 25e3),
  product("Religiosas", "Virgen de Guadalupe", 25e3),
  product("Religiosas", "Set Virgen de Guadalupe con figura", 65e3),
  product("Religiosas", "Set Virgen de Guadalupe con flores", 7e4, "Base de cemento, una flor grande y dos peque\xF1as."),
  product("Envases", "Vela en envase s\xFAper grande con figura", 75e3),
  product("Envases", "Vela en envase grande con figura", 45e3),
  product("Envases", "Vela en envase coraz\xF3n con figura", 29e3),
  product("Envases", "Vela en envase mini con flor", 5e3),
  product("Envases", "Vela en frasco de metal negro", 2e4, "Con tapa de madera."),
  product("Envases", "Vela en frasco de metal estampado", 2e4),
  product("Envases", "Vela en frasco de metal blanco", 2e4, "Con tapa de madera."),
  product("Florales", "Jard\xEDn de suculentas con base redonda", 4e4),
  product("Florales", "Flor de margarita", 3500),
  product("Florales", "Suculentas peque\xF1as", 1500),
  product("Florales", "Flor de rosa o peon\xEDa", 6e3),
  product("Florales", "Mini flor de peon\xEDa", 1e3),
  product("Florales", "Figura de flor u hojas", 1e3),
  product("Florales", "Figura de flor o mariposa", 2500),
  product("Florales", "Margaritas triple", 6e3),
  product("Florales", "Flor de peon\xEDa", 8500),
  product("Corazones", "Corazones con rosas", 11e3),
  product("Corazones", "Coraz\xF3n tejido peque\xF1o", 7e3),
  product("Corazones", "Coraz\xF3n tejido grande", 11e3),
  product("Corazones", "Coraz\xF3n de margarita", 5500),
  product("Figuras", "B\xFAho leyendo", 4e4),
  product("Figuras", "Figura de frutas", 6500),
  product("Detalles", "Caja de velas de petici\xF3n", 15e3, "Cinco velas con texto."),
  product("Detalles", "Tableta aromatizada", 1e4, "Para perfumar espacios peque\xF1os sin encender una vela.")
];
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "CatalogList",
  __ssrInlineRender: true,
  setup(__props) {
    UseDataEstore();
    const categories = ["Todas", .../* @__PURE__ */ new Set([...specials.map((item) => item.categoria), ...Object.keys(shapeGroups).filter((key) => key !== "Todas")])];
    const selected = ref("Todas");
    const search = ref("");
    const limit = ref(8);
    const collection = ref(false);
    ref();
    const active = ref();
    const normalize = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    const entries = [
      ...specials.map((product2) => ({ image: product2.imagen || "", key: product2.id, name: product2.nombre, price: product2.precio, detail: product2.descripcion, groups: [product2.categoria], product: product2 })),
      ...bouquets.map((product2) => ({
        image: product2.imagen || "",
        key: product2.id,
        name: product2.nombre,
        price: product2.precio,
        detail: product2.descripcion,
        groups: product2.id.endsWith("-navideno") ? ["Navide\xF1as", "Bouquets"] : ["Bouquets"],
        product: product2
      })),
      ...candleModels.map((model) => ({
        image: catalogPhoto(model.slug),
        key: model.slug,
        name: model.name,
        price: model.price,
        detail: model.note || "Elige color y aroma.",
        groups: Object.keys(shapeGroups).filter((group) => group !== "Todas" && shapeGroups[group].includes(model)),
        product: null
      }))
    ].sort((a, b) => Number(!!b.image) - Number(!!a.image));
    const results = computed(() => entries.filter(
      (item) => (selected.value === "Todas" || item.groups.includes(selected.value)) && normalize(item.name + " " + item.groups.join(" ")).includes(normalize(search.value))
    ));
    watch([selected, search], () => {
      limit.value = 8;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "productos",
        class: "mx-auto max-w-6xl px-3 py-10 md:px-10",
        "aria-labelledby": "productos-title"
      }, _attrs))} data-v-730a9372><div class="flex flex-wrap items-center justify-between gap-4 sm:pr-24 xl:pr-0" data-v-730a9372><h2 id="productos-title" class="font-brand text-3xl font-bold text-memora-ink min-[370px]:text-4xl md:text-5xl" data-v-730a9372>Nuestro cat\xE1logo</h2><input${ssrRenderAttr("value", unref(search))} type="search" placeholder="Buscar por nombre o categor\xEDa" aria-label="Buscar productos" class="w-full scroll-mt-24 rounded-full border border-memora-violet/40 bg-white px-5 py-3 sm:w-80" data-v-730a9372></div><div class="my-5 flex flex-wrap gap-2" role="group" aria-label="Categor\xEDas de productos" data-v-730a9372><!--[-->`);
      ssrRenderList(categories, (category) => {
        _push(`<button${ssrRenderAttr("aria-pressed", unref(selected) === category)} class="${ssrRenderClass([unref(selected) === category ? "bg-memora-violet text-white" : "bg-white text-memora-violet", "rounded-full border border-memora-violet px-3 py-2 text-sm font-bold"])}" data-v-730a9372>${ssrInterpolate(category)}</button>`);
      });
      _push(`<!--]--></div><div class="mb-4 flex flex-wrap justify-between gap-2 text-sm" data-v-730a9372><span aria-live="polite" data-v-730a9372>${ssrInterpolate(unref(results).length)} ${ssrInterpolate(unref(results).length === 1 ? "producto" : "productos")}</span><a href="https://wa.me/c/573124204011" target="_blank" rel="noopener noreferrer" class="font-bold text-memora-violet underline" data-v-730a9372>Ver fotos en WhatsApp \u2197</a></div><div class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4" data-v-730a9372><!--[-->`);
      ssrRenderList(unref(results).slice(0, unref(limit)), (item) => {
        _push(`<article class="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-white shadow-soft" data-v-730a9372>`);
        if (item.image) {
          _push(`<button type="button"${ssrRenderAttr("aria-label", "Ampliar foto de " + item.name)} class="relative block aspect-square w-full shrink-0 overflow-hidden bg-memora-cream" data-v-730a9372>`);
          _push(ssrRenderComponent(_sfc_main$1$1, {
            src: item.image,
            alt: item.name,
            variant: item.key,
            loading: "lazy",
            class: "h-full w-full"
          }, null, _parent));
          _push(`<span class="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-memora-ink" data-v-730a9372>`);
          _push(ssrRenderComponent(_component_Icon, { name: "ph:magnifying-glass-plus-bold" }, null, _parent));
          _push(`</span></button>`);
        } else {
          _push(`<div class="flex aspect-square w-full shrink-0 flex-col items-center justify-center gap-2 bg-memora-cream text-sm text-memora-ink" data-v-730a9372>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "ph:image-square-duotone",
            class: "h-8 w-8"
          }, null, _parent));
          _push(`<span data-v-730a9372>Foto pendiente</span></div>`);
        }
        _push(`<div class="flex flex-1 flex-col p-3 sm:p-4" data-v-730a9372><p class="text-[11px] font-bold uppercase tracking-wide text-memora-violet" data-v-730a9372>${ssrInterpolate(item.groups.join(" \xB7 "))}</p><h3 class="my-2 text-lg font-bold leading-tight text-memora-ink sm:text-xl" data-v-730a9372>${ssrInterpolate(item.name)}</h3>`);
        if (item.detail) {
          _push(`<p class="mb-3 text-sm leading-snug" data-v-730a9372>${ssrInterpolate(item.detail)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<b class="mt-auto mb-3 text-base" data-v-730a9372>${ssrInterpolate(item.price === null ? "Precio por confirmar" : unref(formatCandlePrice)(item.price))}</b>`);
        if (item.product) {
          _push(`<button${ssrRenderAttr("aria-label", "Agregar " + item.name)} class="action bg-memora-violet text-white" data-v-730a9372>`);
          _push(ssrRenderComponent(_component_Icon, { name: "ph:shopping-cart-simple-bold" }, null, _parent));
          _push(` Agregar </button>`);
        } else {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: { path: "/veladetail", query: { forma: item.key } },
            class: "action border border-memora-violet text-memora-violet"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Personalizar`);
              } else {
                return [
                  createTextVNode("Personalizar")
                ];
              }
            }),
            _: 2
          }, _parent));
        }
        _push(`</div></article>`);
      });
      _push(`<!--]--></div>`);
      if (!unref(results).length) {
        _push(`<p data-v-730a9372>Prueba con otro nombre o selecciona Todas.</p>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(results).length > unref(limit)) {
        _push(`<button class="mx-auto mt-4 block rounded-full border border-memora-violet px-5 py-2 font-bold text-memora-violet" data-v-730a9372>Ver m\xE1s productos</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<dialog aria-label="Foto del producto" class="m-auto w-[92vw] max-w-lg rounded-2xl bg-white p-3 text-memora-ink backdrop:bg-black/60" data-v-730a9372>`);
      if (unref(active)) {
        _push(`<div data-v-730a9372><div class="mb-3 flex items-center justify-between gap-2" data-v-730a9372><h3 class="text-xl font-bold" data-v-730a9372>${ssrInterpolate(unref(active).name)}</h3><button aria-label="Cerrar foto" class="h-10 w-10 shrink-0 rounded-full bg-memora-mist" data-v-730a9372>\u2715</button></div><div class="relative mx-auto aspect-square w-full max-w-[65dvh] overflow-hidden rounded-xl" data-v-730a9372>`);
        _push(ssrRenderComponent(_sfc_main$1$1, {
          src: unref(active).image,
          alt: unref(active).name,
          variant: unref(collection) ? void 0 : unref(active).key,
          class: "h-full w-full"
        }, null, _parent));
        _push(`</div>`);
        if (unref(sheetKey)(unref(active).key) !== unref(active).key) {
          _push(`<button type="button" class="mx-auto mt-2 block px-4 py-2 font-bold text-memora-violet underline" data-v-730a9372>${ssrInterpolate(unref(collection) ? "Ver modelo" : "Ver colecci\xF3n completa")}</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</dialog></section>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/elements/CatalogList.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const CatalogList = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-730a9372"]]);
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "EssenceCard",
  __ssrInlineRender: true,
  props: {
    nombre: {},
    descripcion: {},
    color: {},
    icono: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "overflow-hidden rounded-lg bg-white shadow-soft md:flex md:h-full md:flex-col" }, _attrs))}><div class="flex h-36 items-center justify-center md:h-44 lg:h-48" style="${ssrRenderStyle({ backgroundColor: `${__props.color}22` })}"><div class="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm" style="${ssrRenderStyle({ color: __props.color })}"><span class="text-4xl" aria-hidden="true">${ssrInterpolate(__props.icono)}</span></div></div><div class="p-5 md:flex md:flex-1 md:flex-col md:p-6"><h3 class="mt-2 text-2xl font-bold text-memora-ink">${ssrInterpolate(__props.nombre)}</h3><p class="mt-3 text-lg leading-relaxed text-memora-deep/70">${ssrInterpolate(__props.descripcion)}</p></div></article>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/elements/EssenceCard.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const logo = "" + buildAssetsURL("logo.QdU6F2XL.png");
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "OfferCard",
  __ssrInlineRender: true,
  setup(__props) {
    UseDataEstore();
    const slides = [
      ...shapeGroups.Navide\u00F1as.map((model) => {
        return {
          nombre: model.name,
          precio: model.price,
          imagen: catalogPhoto(model.slug),
          query: { forma: model.slug, color: christmasColor(model.slug) }
        };
      }),
      ...specials.filter((item) => item.categoria === "Navide\xF1as").map((item) => ({ ...item, query: null })),
      ...bouquets.filter((item) => item.id.endsWith("-navideno")).map((item) => ({ ...item, query: null }))
    ];
    const index = ref(slides.findIndex((item) => {
      var _a;
      return ((_a = item.query) == null ? void 0 : _a.forma) === "papa-noel-manzana";
    }));
    const current = computed(() => slides[index.value]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "oferta",
        "aria-label": "Velas navide\xF1as",
        "aria-roledescription": "carrusel",
        class: "bg-gradient-to-b from-memora-mist to-[#F0FAFF] px-4 pb-12 pt-6 text-center text-memora-ink"
      }, _attrs))} data-v-d2648a61><img${ssrRenderAttr("src", unref(logo))} class="mx-auto w-36 md:w-44" alt="Memora" data-v-d2648a61><p class="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-memora-violet" data-v-d2648a61>\u2726 Promo de la semana \u2726</p><h1 class="mt-3 font-brand text-4xl font-bold md:text-6xl" data-v-d2648a61>Velas navide\xF1as</h1><div class="mx-auto mt-6 flex max-w-xl items-center justify-between gap-2" data-v-d2648a61><button aria-label="Anterior" class="arrow" data-v-d2648a61>`);
      _push(ssrRenderComponent(_component_Icon, { name: "ph:caret-left-bold" }, null, _parent));
      _push(`</button><div class="aspect-square w-full min-w-0 max-w-sm touch-pan-y overflow-hidden rounded-[2rem] bg-white shadow-soft" data-v-d2648a61>`);
      if (unref(current).imagen) {
        _push(ssrRenderComponent(_sfc_main$1$1, {
          key: unref(current).imagen,
          src: unref(current).imagen,
          alt: unref(current).nombre,
          class: "h-full w-full"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div><button aria-label="Siguiente" class="arrow" data-v-d2648a61>`);
      _push(ssrRenderComponent(_component_Icon, { name: "ph:caret-right-bold" }, null, _parent));
      _push(`</button></div><div class="my-3 flex justify-center" data-v-d2648a61><!--[-->`);
      ssrRenderList(slides, (item, i) => {
        _push(`<button${ssrRenderAttr("aria-label", "Ver " + item.nombre)}${ssrRenderAttr("aria-pressed", unref(index) === i)} class="p-1.5 sm:p-2" data-v-d2648a61><span class="${ssrRenderClass([unref(index) === i ? "w-6" : "w-2 opacity-30", "block h-2 rounded-full bg-memora-violet transition-all"])}" data-v-d2648a61></span></button>`);
      });
      _push(`<!--]--></div><div aria-live="polite" aria-atomic="true" data-v-d2648a61>`);
      if (unref(current).query === null && unref(current).nombre.startsWith("Set ")) {
        _push(`<p class="text-sm" data-v-d2648a61>Incluye base de cer\xE1mica y empaque.</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<h2 class="text-2xl font-bold" data-v-d2648a61>${ssrInterpolate(unref(current).nombre)}</h2><p class="mt-1 text-xl font-bold text-memora-violet" data-v-d2648a61>${ssrInterpolate(unref(current).precio === null ? "Precio por confirmar" : unref(formatCandlePrice)(unref(current).precio))}</p></div><div class="mt-5 flex flex-wrap justify-center gap-2" data-v-d2648a61>`);
      if (unref(current).precio !== null) {
        _push(`<button class="rounded-lg bg-memora-violet px-4 py-3 font-bold text-white" data-v-d2648a61>Agregar al carrito</button>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(current).query) {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: { path: "/veladetail", query: unref(current).query },
          class: "rounded-lg border border-memora-violet px-4 py-3 font-bold text-memora-violet"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Personalizar`);
            } else {
              return [
                createTextVNode("Personalizar")
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/elements/OfferCard.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const OfferCard = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-d2648a61"]]);
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "PersonalizerCard",
  __ssrInlineRender: true,
  setup(__props) {
    const steps = ["Color", "Forma", "Aroma"];
    const featuredCandles = [
      { slug: "cubo-flores", alt: "Margaritas c\xFAbicas" },
      { slug: "arbol-floral", alt: "\xC1rbol de flor de cerezo" },
      { slug: "cilindro-corazones", alt: "San Valent\xEDn corazones" },
      { slug: "oso-floral", alt: "Oso floral con mo\xF1o" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "personaliza",
        class: "bg-memora-ink rounded-xl px-4 py-5 text-white md:mx-auto md:max-w-5xl md:px-10 md:py-10 lg:max-w-6xl lg:px-14"
      }, _attrs))}><h2 class="text-center font-brand text-2xl font-semibold">Personaliza tu vela</h2><div class="mt-3 grid grid-cols-4 gap-2 md:mx-auto md:mt-6 md:max-w-4xl md:gap-4"><!--[-->`);
      ssrRenderList(featuredCandles, (candle) => {
        _push(`<div class="aspect-square overflow-hidden rounded bg-memora-wax">`);
        _push(ssrRenderComponent(_sfc_main$1$1, {
          src: unref(catalogPhoto)(candle.slug),
          alt: candle.alt,
          variant: candle.slug,
          loading: "lazy",
          class: "h-full w-full transition duration-300 hover:scale-105"
        }, null, _parent));
        _push(`</div>`);
      });
      _push(`<!--]--></div><p class="mx-auto mt-3 max-w-[240px] text-center font-bold text-lg leading-relaxed text-white/90 md:mt-6 md:max-w-2xl md:text-xl"> Convierte tu espacio en algo unico, algo que sea solo tuyo. </p><div class="mt-3 flex justify-center gap-2 md:mt-5 md:gap-4"><!--[-->`);
      ssrRenderList(steps, (step) => {
        _push(`<span class="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold">${ssrInterpolate(step)}</span>`);
      });
      _push(`<!--]--></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/veladetail",
        class: "mx-auto font-extrabold mt-4 block w-fit rounded bg-memora-mist px-7 py-2 text-lg text-memora-ink md:mt-6 md:px-10 md:py-3 md:text-xl"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Empieza a personalizar `);
          } else {
            return [
              createTextVNode(" Empieza a personalizar ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</section>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/elements/PersonalizerCard.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "BouquetCarousel",
  __ssrInlineRender: true,
  setup(__props) {
    UseDataEstore();
    ref(null);
    const canGoBack = ref(false);
    const canGoForward = ref(true);
    const money = (price) => new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(price);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "bouquets",
        "aria-labelledby": "bouquets-title",
        class: "bg-[#F0FAFF] py-12 md:py-16"
      }, _attrs))}><div class="mx-auto max-w-6xl px-5 md:px-8 lg:px-12"><div class="flex flex-wrap items-end justify-between gap-6"><div class="max-w-xl"><p class="text-sm font-bold uppercase tracking-[0.22em] text-memora-violet">Flores que se convierten en recuerdos</p><h2 id="bouquets-title" class="mt-3 font-brand text-4xl font-bold text-memora-ink md:text-5xl">Nuestros bouquets</h2><p class="mt-3 text-lg text-memora-deep/75">Arreglos de flores en cera, listos para regalar y hacer especial cada momento.</p></div><div class="flex gap-3"><button aria-label="Ver bouquets anteriores" aria-controls="bouquets-track"${ssrIncludeBooleanAttr(!unref(canGoBack)) ? " disabled" : ""} class="flex h-11 w-11 items-center justify-center rounded-full border border-memora-violet text-memora-violet transition hover:bg-memora-violet hover:text-white disabled:cursor-default disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "ph:arrow-left-bold",
        class: "h-5 w-5"
      }, null, _parent));
      _push(`</button><button aria-label="Ver bouquets siguientes" aria-controls="bouquets-track"${ssrIncludeBooleanAttr(!unref(canGoForward)) ? " disabled" : ""} class="flex h-11 w-11 items-center justify-center rounded-full border border-memora-violet text-memora-violet transition hover:bg-memora-violet hover:text-white disabled:cursor-default disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "ph:arrow-right-bold",
        class: "h-5 w-5"
      }, null, _parent));
      _push(`</button></div></div><ul id="bouquets-track" aria-label="Bouquets disponibles" tabindex="0" class="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-memora-violet"><!--[-->`);
      ssrRenderList(unref(bouquets), (bouquet) => {
        _push(`<li class="flex w-[85%] shrink-0 snap-start sm:w-[calc(50%_-_0.625rem)] lg:w-[calc(33.333%_-_0.834rem)]"><article class="flex w-full flex-col overflow-hidden rounded-2xl border border-memora-violet/10 bg-white shadow-sm"><div class="aspect-square overflow-hidden bg-memora-mist/30">`);
        if (bouquet.imagen) {
          _push(ssrRenderComponent(_sfc_main$1$1, {
            src: bouquet.imagen,
            alt: bouquet.nombre,
            loading: "lazy",
            class: "h-full w-full"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="flex flex-1 flex-col p-5"><h3 class="text-xl font-bold text-memora-ink">${ssrInterpolate(bouquet.nombre)}</h3><p class="mt-2 flex-1 text-base leading-relaxed text-memora-deep/75">${ssrInterpolate(bouquet.descripcion)}</p><p class="mt-5 text-2xl font-bold text-memora-violet">${ssrInterpolate(money(bouquet.precio))}</p><button${ssrRenderAttr("aria-label", `Agregar ${bouquet.nombre} al carrito`)} class="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-memora-ink px-4 py-3 font-bold text-white transition hover:bg-memora-violet focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-memora-violet">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "ph:shopping-cart-simple-bold",
          class: "h-5 w-5"
        }, null, _parent));
        _push(` Agregar al carrito </button></div></article></li>`);
      });
      _push(`<!--]--></ul></div></section>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/elements/BouquetCarousel.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const essenceStore = useEssenceStore();
    const { essences } = storeToRefs(essenceStore);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<main${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#F0FAFF] text-memora-deep" }, _attrs))}>`);
      _push(ssrRenderComponent(FloatingCartPopup, null, null, _parent));
      _push(ssrRenderComponent(OfferCard, null, null, _parent));
      _push(ssrRenderComponent(CatalogList, null, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`<section id="personaliza" class="-mt-px bg-[#F0FAFF] px-4 md:px-8 md:py-12 lg:px-12 lg:py-16">`);
      _push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
      _push(`</section><section id="catalogo" class="-mt-px bg-[#F0FAFF] py-14"><div class="mx-auto max-w-6xl px-5 md:px-8 lg:px-12"><div class="flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p class="text-base font-bold uppercase tracking-[0.22em] text-memora-violet">MEMORA</p><h2 class="mt-3 font-brand text-4xl font-bold text-memora-ink md:text-6xl"> Conoce nuestras esencias </h2></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/veladetail",
        class: "w-fit rounded border border-memora-ink px-5 py-3 text-base font-bold text-memora-ink"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Empieza a personalizar `);
          } else {
            return [
              createTextVNode(" Empieza a personalizar ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><!--[-->`);
      ssrRenderList(unref(essences), (essence) => {
        _push(ssrRenderComponent(_sfc_main$4, {
          key: essence.id,
          nombre: essence.nombre,
          descripcion: essence.descripcion,
          color: essence.color,
          icono: essence.icono
        }, null, _parent));
      });
      _push(`<!--]--></div></div></section></main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BxCBJSrn.mjs.map
