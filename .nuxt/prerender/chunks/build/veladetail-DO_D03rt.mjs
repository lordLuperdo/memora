import { _ as __nuxt_component_0 } from './nuxt-link-C3CaTRDL.mjs';
import __nuxt_component_1 from './index-O06N31CU.mjs';
import { defineComponent, mergeProps, withCtx, createVNode, unref, ref, computed, watch, nextTick, useSSRContext } from 'file://C:/Users/ACER/Documents/yo/memora/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrRenderStyle, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'file://C:/Users/ACER/Documents/yo/memora/node_modules/vue/server-renderer/index.mjs';
import { U as UseDataEstore, u as useEssenceStore, F as FloatingCartPopup, s as shapeGroups, e as candleColors, b as candleModels, g as candleImage, _ as _sfc_main$1$1, h as hasFixedPhoto, c as catalogPhoto, f as formatCandlePrice } from './FloatingCartPopup-CrE1gPIC.mjs';
import { a as useRoute } from './server.mjs';
import { storeToRefs } from 'file://C:/Users/ACER/Documents/yo/memora/node_modules/pinia/dist/pinia.prod.cjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/ufo/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/@iconify/vue/dist/iconify.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/@iconify/utils/lib/css/icon.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/perfect-debounce/dist/index.mjs';
import '../_/nitro.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/h3/dist/index.mjs';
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
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/unctx/dist/index.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/vue-router/vue-router.node.mjs';
import '../_/renderer.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/unhead/dist/server.mjs';
import 'node:async_hooks';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/devalue/index.js';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/unhead/dist/plugins.mjs';
import 'file://C:/Users/ACER/Documents/yo/memora/node_modules/unhead/dist/utils.mjs';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "CandleCustomizerFrame",
  __ssrInlineRender: true,
  props: {
    essences: {}
  },
  emits: ["add"],
  setup(__props, { emit: __emit }) {
    var _a;
    const props = __props;
    const colors = candleColors;
    const { query } = useRoute();
    const group = ref("Todas");
    const shapes = computed(() => shapeGroups[group.value]);
    const selectedColor = ref(colors[3]);
    const selectedShape = ref(candleModels[1]);
    const selectedEssence = ref((_a = props.essences[0]) != null ? _a : null);
    const imageHasError = ref(false);
    const isFragranceOpen = ref(false);
    const shapeScroller = ref(null);
    const canScrollShapesLeft = ref(false);
    const canScrollShapesRight = ref(true);
    const updateShapeScroll = () => {
      const scroller = shapeScroller.value;
      if (!scroller) return;
      canScrollShapesLeft.value = scroller.scrollLeft > 2;
      canScrollShapesRight.value = scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 2;
    };
    const velachoicen = computed(() => {
      var _a2;
      const imageName = candleImage(selectedShape.value.slug, selectedColor.value.slug);
      return {
        color: selectedColor.value.name,
        colorSlug: selectedColor.value.slug,
        forma: selectedShape.value.name,
        formaSlug: selectedShape.value.slug,
        fragancia: ((_a2 = selectedEssence.value) == null ? void 0 : _a2.nombre) || "Esencias",
        imageName,
        imageSrc: imageName
      };
    });
    watch([selectedColor, selectedShape], () => {
      imageHasError.value = false;
    });
    function alignShape() {
      const row = shapeScroller.value;
      const active = row == null ? void 0 : row.querySelector('[aria-pressed="true"]');
      if (row && active) row.scrollLeft += active.getBoundingClientRect().left - row.getBoundingClientRect().left;
      updateShapeScroll();
    }
    watch(group, () => {
      var _a2;
      if (!shapes.value.some((item) => item.slug === selectedShape.value.slug)) {
        selectedShape.value = (_a2 = shapes.value.find((item) => item.price !== null)) != null ? _a2 : shapes.value[0];
      }
      nextTick(alignShape);
    });
    watch(selectedShape, () => nextTick(alignShape));
    return (_ctx, _push, _parent, _attrs) => {
      var _a2, _b;
      const _component_Icon = __nuxt_component_1;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-5xl px-4 py-6 md:rounded-lg md:bg-[#F0FAFF] md:px-8 md:py-8 md:shadow-soft lg:max-w-6xl lg:px-12 lg:py-12" }, _attrs))}><div role="group" aria-label="Filtrar formas" class="mb-6 flex flex-wrap justify-center gap-2"><!--[-->`);
      ssrRenderList(unref(shapeGroups), (_, name) => {
        _push(`<button${ssrRenderAttr("aria-pressed", unref(group) === name)} class="${ssrRenderClass([unref(group) === name ? "bg-memora-violet text-white" : "bg-white text-memora-violet", "rounded-full border border-memora-violet px-3 py-2 text-sm font-bold transition-colors md:px-4"])}">${ssrInterpolate(name)}</button>`);
      });
      _push(`<!--]--></div><div class="grid gap-8 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14"><div><div class="relative mx-auto mt-5 w-full max-w-[500px] pl-12 md:pl-16"><div class="absolute left-0 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-3 rounded-full bg-memora-ink px-2 py-3 md:gap-4"><!--[-->`);
      ssrRenderList(unref(colors), (color) => {
        _push(`<button${ssrRenderAttr("aria-label", color.name)}${ssrRenderAttr("aria-pressed", unref(selectedColor).slug === color.slug)}${ssrRenderAttr("title", color.name)} class="${ssrRenderClass([unref(selectedColor).slug === color.slug ? "border-white" : "border-transparent", "h-6 w-6 rounded-full border-2 md:h-7 md:w-7"])}" style="${ssrRenderStyle({ backgroundColor: color.value })}"></button>`);
      });
      _push(`<!--]--></div><div class="flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg bg-neutral-200">`);
      if (!unref(imageHasError)) {
        _push(ssrRenderComponent(_sfc_main$1$1, {
          src: unref(velachoicen).imageSrc,
          alt: unref(hasFixedPhoto)(unref(selectedShape).slug) ? unref(velachoicen).forma : unref(velachoicen).forma + " " + unref(velachoicen).color,
          class: "h-full w-full",
          contain: "",
          onError: ($event) => imageHasError.value = true
        }, null, _parent));
      } else {
        _push(`<p class="px-6 text-center text-sm">No se pudo cargar la imagen. Prueba otro color.</p>`);
      }
      _push(`</div>`);
      if (unref(hasFixedPhoto)(unref(selectedShape).slug)) {
        _push(`<p class="mt-2 text-center text-sm"> La foto muestra el modelo original. Elegiste el color <strong>${ssrInterpolate(unref(selectedColor).name)}</strong>. </p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="mx-auto w-full max-w-[340px] md:max-w-[380px] lg:max-w-[420px]"><h2 class="text-center font-brand text-2xl font-medium text-memora-violet md:text-3xl">Forma</h2><label for="candle-model" class="sr-only">Selecciona un modelo</label><select id="candle-model" class="mt-3 w-full rounded-lg border border-memora-violet/30 bg-white px-3 py-2 text-memora-deep"><!--[-->`);
      ssrRenderList(unref(shapes), (shape) => {
        _push(`<option${ssrRenderAttr("value", shape)}${ssrIncludeBooleanAttr(Array.isArray(unref(selectedShape)) ? ssrLooseContain(unref(selectedShape), shape) : ssrLooseEqual(unref(selectedShape), shape)) ? " selected" : ""}>${ssrInterpolate(shape.name)}</option>`);
      });
      _push(`<!--]--></select><div class="mt-3 grid grid-cols-[36px_minmax(0,1fr)_36px] items-center gap-1.5"><button class="flex h-9 w-9 items-center justify-center rounded-full bg-white text-memora-violet shadow-soft transition disabled:cursor-default disabled:opacity-30"${ssrIncludeBooleanAttr(!unref(canScrollShapesLeft)) ? " disabled" : ""} aria-label="Ver formas anteriores">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "ph:caret-left-bold",
        class: "h-5 w-5"
      }, null, _parent));
      _push(`</button><div class="flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto py-1 [scrollbar-width:none] [-ms-overflow-style:none] [&amp;::-webkit-scrollbar]:hidden md:gap-4"><!--[-->`);
      ssrRenderList(unref(shapes), (shape) => {
        _push(`<button class="${ssrRenderClass([unref(selectedShape).slug === shape.slug ? "ring-2 ring-memora-violet" : "", "flex h-14 w-14 shrink-0 snap-start items-center justify-center rounded-full border border-[#d9a996] bg-white text-[#c78670]"])}"${ssrRenderAttr("aria-label", shape.name)}${ssrRenderAttr("aria-pressed", unref(selectedShape).slug === shape.slug)}${ssrRenderAttr("title", shape.name)}>`);
        _push(ssrRenderComponent(_sfc_main$1$1, {
          src: unref(catalogPhoto)(shape.slug) || unref(candleImage)(shape.slug, "rosa"),
          variant: shape.slug,
          alt: "",
          class: "h-12 w-12 rounded-full",
          loading: "lazy",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</button>`);
      });
      _push(`<!--]--></div><button class="flex h-9 w-9 items-center justify-center rounded-full bg-white text-memora-violet shadow-soft transition disabled:cursor-default disabled:opacity-30"${ssrIncludeBooleanAttr(!unref(canScrollShapesRight)) ? " disabled" : ""} aria-label="Ver formas siguientes">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "ph:caret-right-bold",
        class: "h-5 w-5"
      }, null, _parent));
      _push(`</button></div><div class="mt-4 text-center" aria-live="polite"><p class="font-bold text-memora-deep">${ssrInterpolate(unref(selectedShape).name)}</p><p class="mt-1 text-2xl font-bold text-memora-violet">${ssrInterpolate(unref(selectedShape).price === null ? "Precio por confirmar" : unref(formatCandlePrice)(unref(selectedShape).price))}</p>`);
      if (unref(selectedShape).note) {
        _push(`<p class="mt-1 text-sm">${ssrInterpolate(unref(selectedShape).note)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><h2 class="mt-5 text-center font-brand text-2xl font-medium text-memora-violet md:text-3xl">Esencias</h2><div class="relative mt-2"><button class="flex w-full items-center justify-between rounded-full bg-memora-violet px-4 py-2 text-base font-bold text-white"><span>${ssrInterpolate((_a2 = unref(selectedEssence)) == null ? void 0 : _a2.icono)} ${ssrInterpolate(((_b = unref(selectedEssence)) == null ? void 0 : _b.nombre) || "Selecciona una esencia")}</span>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "ph:caret-down-bold",
        class: "h-4 w-4"
      }, null, _parent));
      _push(`</button>`);
      if (unref(isFragranceOpen)) {
        _push(`<div class="mt-1 rounded-2xl bg-memora-violet px-4 pb-3 text-white shadow-soft md:max-h-80 md:overflow-y-auto"><!--[-->`);
        ssrRenderList(props.essences, (essence) => {
          _push(`<button class="block w-full border-b border-white/30 py-2 text-left text-lg"><span class="font-bold">${ssrInterpolate(essence.icono)} ${ssrInterpolate(essence.nombre)}</span><span class="mt-1 block text-sm text-white/80">${ssrInterpolate(essence.descripcion)}</span></button>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><button${ssrIncludeBooleanAttr(unref(selectedShape).price === null) ? " disabled" : ""} class="mt-4 w-full rounded bg-memora-ink px-4 py-3 text-lg font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">${ssrInterpolate(unref(selectedShape).price === null ? "Precio pendiente de confirmar" : "Agregar al carrito")}</button></div></div></section>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/elements/CandleCustomizerFrame.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "veladetail",
  __ssrInlineRender: true,
  setup(__props) {
    const store = UseDataEstore();
    const essenceStore = useEssenceStore();
    const { essences } = storeToRefs(essenceStore);
    const agregarPersonalizada = (opciones) => {
      const model = candleModels.find((item) => item.slug === opciones.formaSlug);
      if (!model || model.price === null) return;
      const formaSlug = model.slug;
      const colorSlug = opciones.color.toLowerCase();
      store.agregarAlCarrito({
        id: `vela-personalizada-${formaSlug}-${colorSlug}-${opciones.fragancia.toLowerCase().replaceAll(" ", "-")}`,
        nombre: `${model.name} + ${opciones.fragancia}`,
        descripcion: "Personaliza tu vela",
        precio: model.price,
        imagen: opciones.imagen,
        opciones: {
          color: opciones.color,
          forma: opciones.forma,
          fragancia: opciones.fragancia
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_Icon = __nuxt_component_1;
      _push(`<main${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-memora-mist text-memora-deep" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "fixed left-4 top-4 z-50 flex h-11 items-center gap-2 rounded-full bg-white px-4 font-bold text-memora-violet shadow-soft transition hover:bg-memora-violet hover:text-white md:left-8 md:top-6",
        "aria-label": "Volver al inicio"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "ph:arrow-left-bold",
              class: "h-5 w-5"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>Volver</span>`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "ph:arrow-left-bold",
                class: "h-5 w-5"
              }),
              createVNode("span", null, "Volver")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(FloatingCartPopup, null, null, _parent));
      _push(`<section class="mx-auto max-w-6xl px-1 pb-10 pt-20 md:px-8 lg:px-10"><div class="mb-2 px-4 max-w-2xl md:mb-4 lg:max-w-3xl"><p class="text-base font-bold uppercase tracking-[0.22em] text-memora-violet">Color \xB7 Forma \xB7 Aroma</p><h1 class="mt-3 font-brand text-4xl font-bold text-memora-ink md:text-6xl"> Personaliza tu vela </h1></div>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        essences: unref(essences),
        onAdd: agregarPersonalizada
      }, null, _parent));
      _push(`</section></main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/veladetail.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=veladetail-DO_D03rt.mjs.map
