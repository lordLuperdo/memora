import { b as buildAssetsURL } from '../_/nitro.mjs';
import { defineStore, storeToRefs } from 'file://C:/Users/ACER/Documents/yo/memora/node_modules/pinia/dist/pinia.prod.cjs';
import __nuxt_component_1 from './index-O06N31CU.mjs';
import { defineComponent, ref, computed, watch, unref, mergeProps, useSSRContext } from 'file://C:/Users/ACER/Documents/yo/memora/node_modules/vue/index.mjs';
import { ssrRenderComponent, ssrInterpolate, ssrRenderTeleport, ssrRenderList, ssrRenderAttrs, ssrRenderAttr, ssrRenderClass, ssrRenderStyle } from 'file://C:/Users/ACER/Documents/yo/memora/node_modules/vue/server-renderer/index.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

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
const __vite_glob_0_0 = "" + buildAssetsURL("arbol-floral.BDWI-UwX.webp");
const __vite_glob_0_1 = "" + buildAssetsURL("arbol-navidad.D2p0M53E.webp");
const __vite_glob_0_2 = "" + buildAssetsURL("balon-futbol.BYr2V2Uz.webp");
const __vite_glob_0_3 = "" + buildAssetsURL("bouquet-azul-navideno.BqVQbOwx.webp");
const __vite_glob_0_4 = "" + buildAssetsURL("bouquet-mediano-blanco.B15EhjWz.webp");
const __vite_glob_0_5 = "" + buildAssetsURL("bouquet-mediano-floral.f4JmL8Px.webp");
const __vite_glob_0_6 = "" + buildAssetsURL("bouquet-mediano-lila.BAG27Q0q.webp");
const __vite_glob_0_7 = "" + buildAssetsURL("bouquet-mediano-rojo._1h10PTS.webp");
const __vite_glob_0_8 = "" + buildAssetsURL("bouquet-mini-rojo.Bjf1MGk_.webp");
const __vite_glob_0_9 = "" + buildAssetsURL("bouquet-rojo-navideno.93gDWERX.webp");
const __vite_glob_0_10 = "" + buildAssetsURL("burbujas-mediana.Dg14hAL_.webp");
const __vite_glob_0_11 = "" + buildAssetsURL("burbujas-redondo.DcQOtMts.webp");
const __vite_glob_0_12 = "" + buildAssetsURL("caja-rosas.CJvCZ-Ty.webp");
const __vite_glob_0_13 = "" + buildAssetsURL("calabaza-halloween.B88sGgwY.webp");
const __vite_glob_0_14 = "" + buildAssetsURL("calcetin-navidad.eB_soaZy.webp");
const __vite_glob_0_15 = "" + buildAssetsURL("casa-pesebre.BjYAVkkb.webp");
const __vite_glob_0_16 = "" + buildAssetsURL("catalogo-angel-de-alas-abiertas.B4cTkeyW.webp");
const __vite_glob_0_17 = "" + buildAssetsURL("catalogo-bouquet-amanecer.DIbq-F4y.webp");
const __vite_glob_0_18 = "" + buildAssetsURL("catalogo-bouquet-canasta-floral.BraG0xLi.webp");
const __vite_glob_0_19 = "" + buildAssetsURL("catalogo-bouquet-florero-floral-largo.B9iIqrEp.webp");
const __vite_glob_0_20 = "" + buildAssetsURL("catalogo-bouquet-grande-azul.DkbfV3IX.webp");
const __vite_glob_0_21 = "" + buildAssetsURL("catalogo-bouquet-grande-negro.CH6B8B4W.webp");
const __vite_glob_0_22 = "" + buildAssetsURL("catalogo-bouquet-grande-rosa.FMS14pzB.webp");
const __vite_glob_0_23 = "" + buildAssetsURL("catalogo-bouquet-mini-floral.BYszPi2o.webp");
const __vite_glob_0_24 = "" + buildAssetsURL("catalogo-bouquet-pequeno-rosa.BsEIsrrl.webp");
const __vite_glob_0_25 = "" + buildAssetsURL("catalogo-bouquet-pequeno-verde.BllPQBjR.webp");
const __vite_glob_0_26 = "" + buildAssetsURL("catalogo-bouquet-primaveral-amarillo.BJ33qiXx.webp");
const __vite_glob_0_27 = "" + buildAssetsURL("catalogo-buho-leyendo.Dasy77RT.webp");
const __vite_glob_0_28 = "" + buildAssetsURL("catalogo-caja-de-velas-de-peticion.CYEoCuF8.webp");
const __vite_glob_0_29 = "" + buildAssetsURL("catalogo-corazon-de-margarita.BSlnYlI4.webp");
const __vite_glob_0_30 = "" + buildAssetsURL("catalogo-corazon-tejido-grande.-_LP5eW8.webp");
const __vite_glob_0_31 = "" + buildAssetsURL("catalogo-corazon-tejido-pequeno.CjBQ7n2F.webp");
const __vite_glob_0_32 = "" + buildAssetsURL("catalogo-corazones-con-rosas.DjYDqqx2.webp");
const __vite_glob_0_33 = "" + buildAssetsURL("catalogo-figura-de-flor-o-mariposa.CdlvM1wS.webp");
const __vite_glob_0_34 = "" + buildAssetsURL("catalogo-figura-de-flor-u-hojas.CbwTms4B.webp");
const __vite_glob_0_35 = "" + buildAssetsURL("catalogo-figura-de-frutas.D3QeDHyS.webp");
const __vite_glob_0_36 = "" + buildAssetsURL("catalogo-flor-de-margarita.Pn4E1UPs.webp");
const __vite_glob_0_37 = "" + buildAssetsURL("catalogo-flor-de-peonia.DU39YDGU.webp");
const __vite_glob_0_38 = "" + buildAssetsURL("catalogo-flor-de-rosa-o-peonia.BVnApb4o.webp");
const __vite_glob_0_39 = "" + buildAssetsURL("catalogo-jardin-de-suculentas-con-base-redonda.RnLur0N6.webp");
const __vite_glob_0_40 = "" + buildAssetsURL("catalogo-margaritas-triple.C5ZcxZea.webp");
const __vite_glob_0_41 = "" + buildAssetsURL("catalogo-mini-flor-de-peonia.swI8A-kN.webp");
const __vite_glob_0_42 = "" + buildAssetsURL("catalogo-set-gnomo-timido-navideno.C5hPQtD1.webp");
const __vite_glob_0_43 = "" + buildAssetsURL("catalogo-set-papa-noel-manzana-navideno.DvBKD-kB.webp");
const __vite_glob_0_44 = "" + buildAssetsURL("catalogo-set-papa-noel-regalos-navideno.Ca_fxaWT.webp");
const __vite_glob_0_45 = "" + buildAssetsURL("catalogo-set-virgen-de-guadalupe-con-figura.XzycrwtZ.webp");
const __vite_glob_0_46 = "" + buildAssetsURL("catalogo-set-virgen-de-guadalupe-con-flores.BU9YkijZ.webp");
const __vite_glob_0_47 = "" + buildAssetsURL("catalogo-suculentas-pequenas.C0QZRAcc.webp");
const __vite_glob_0_48 = "" + buildAssetsURL("catalogo-tableta-aromatizada.Ds184or7.webp");
const __vite_glob_0_49 = "" + buildAssetsURL("catalogo-vela-en-envase-corazon-con-figura.BlJtTGF-.webp");
const __vite_glob_0_50 = "" + buildAssetsURL("catalogo-vela-en-envase-grande-con-figura.lmOpY6Ok.webp");
const __vite_glob_0_51 = "" + buildAssetsURL("catalogo-vela-en-envase-mini-con-flor.B-XcyH1G.webp");
const __vite_glob_0_52 = "" + buildAssetsURL("catalogo-vela-en-envase-super-grande-con-figura.D5zsXSZU.webp");
const __vite_glob_0_53 = "" + buildAssetsURL("catalogo-vela-en-frasco-de-metal-blanco.DywDCWp4.webp");
const __vite_glob_0_54 = "" + buildAssetsURL("catalogo-vela-en-frasco-de-metal-estampado.DeyovLX8.webp");
const __vite_glob_0_55 = "" + buildAssetsURL("catalogo-vela-en-frasco-de-metal-negro.aJiqmdy0.webp");
const __vite_glob_0_56 = "" + buildAssetsURL("catalogo-virgen-de-guadalupe.DmAwW-0p.webp");
const __vite_glob_0_57 = "" + buildAssetsURL("catalogo-virgen-maria-pequena.C3Ukdtsq.webp");
const __vite_glob_0_58 = "" + buildAssetsURL("cesta-hortensia.C_13GkKT.webp");
const __vite_glob_0_59 = "" + buildAssetsURL("cilindro-burbujas.BBXiE3Mv.webp");
const __vite_glob_0_60 = "" + buildAssetsURL("cilindro-corazones.CFIQo2b2.webp");
const __vite_glob_0_61 = "" + buildAssetsURL("corazones-apilados.omOA1y8M.webp");
const __vite_glob_0_62 = "" + buildAssetsURL("cubo-burbujas.DH8jzoaY.webp");
const __vite_glob_0_63 = "" + buildAssetsURL("cubo-flores.DOT1W52h.webp");
const __vite_glob_0_64 = "" + buildAssetsURL("flor-loto.CnDA5fAW.webp");
const __vite_glob_0_65 = "" + buildAssetsURL("frangipani-triple.DF0ESpVD.webp");
const __vite_glob_0_66 = "" + buildAssetsURL("geometricas.BjUTHchj.webp");
const __vite_glob_0_67 = "" + buildAssetsURL("gnomo-regalos.CerWo170.webp");
const __vite_glob_0_68 = "" + buildAssetsURL("gnomo-timido.D4aT2aIG.webp");
const __vite_glob_0_69 = "" + buildAssetsURL("jardin-suculentas.BSarqe9r.webp");
const __vite_glob_0_70 = "" + buildAssetsURL("oso-globos.C7Z1KtAi.webp");
const __vite_glob_0_71 = "" + buildAssetsURL("osos.Dw74qU7C.webp");
const __vite_glob_0_72 = "" + buildAssetsURL("ovejita-corbatin.CPo-rjIP.webp");
const __vite_glob_0_73 = "" + buildAssetsURL("papa-noel-manzana.Bx_ZvDhH.webp");
const __vite_glob_0_74 = "" + buildAssetsURL("pastel-crema.QDNP_FEv.webp");
const __vite_glob_0_75 = "" + buildAssetsURL("ramo-margarita-girasol.BcM39D3e.webp");
const __vite_glob_0_76 = "" + buildAssetsURL("ramo-peonias.DXllKuVB.webp");
const __vite_glob_0_77 = "" + buildAssetsURL("ramo-tulipanes-grande.DtcTK9XQ.webp");
const __vite_glob_0_78 = "" + buildAssetsURL("ramo-tulipanes.3rDiJUTa.webp");
const __vite_glob_0_79 = "" + buildAssetsURL("sagrada-familia-catolica.ChG4QPj0.webp");
const __vite_glob_0_80 = "" + buildAssetsURL("sagrada-familia-doble.BPgWi2UH.webp");
const __vite_glob_0_81 = "" + buildAssetsURL("vasos.CaG2rvPf.webp");
const __vite_glob_0_82 = "" + buildAssetsURL("virgen-con-nino.52Rh37fT.webp");
const __vite_glob_0_83 = "" + buildAssetsURL("virgen-rezando.B2vtFjt8.webp");
const sheets = /* @__PURE__ */ Object.assign({
  "/assets/catalogo/arbol-floral.webp": __vite_glob_0_0,
  "/assets/catalogo/arbol-navidad.webp": __vite_glob_0_1,
  "/assets/catalogo/balon-futbol.webp": __vite_glob_0_2,
  "/assets/catalogo/bouquet-azul-navideno.webp": __vite_glob_0_3,
  "/assets/catalogo/bouquet-mediano-blanco.webp": __vite_glob_0_4,
  "/assets/catalogo/bouquet-mediano-floral.webp": __vite_glob_0_5,
  "/assets/catalogo/bouquet-mediano-lila.webp": __vite_glob_0_6,
  "/assets/catalogo/bouquet-mediano-rojo.webp": __vite_glob_0_7,
  "/assets/catalogo/bouquet-mini-rojo.webp": __vite_glob_0_8,
  "/assets/catalogo/bouquet-rojo-navideno.webp": __vite_glob_0_9,
  "/assets/catalogo/burbujas-mediana.webp": __vite_glob_0_10,
  "/assets/catalogo/burbujas-redondo.webp": __vite_glob_0_11,
  "/assets/catalogo/caja-rosas.webp": __vite_glob_0_12,
  "/assets/catalogo/calabaza-halloween.webp": __vite_glob_0_13,
  "/assets/catalogo/calcetin-navidad.webp": __vite_glob_0_14,
  "/assets/catalogo/casa-pesebre.webp": __vite_glob_0_15,
  "/assets/catalogo/catalogo-angel-de-alas-abiertas.webp": __vite_glob_0_16,
  "/assets/catalogo/catalogo-bouquet-amanecer.webp": __vite_glob_0_17,
  "/assets/catalogo/catalogo-bouquet-canasta-floral.webp": __vite_glob_0_18,
  "/assets/catalogo/catalogo-bouquet-florero-floral-largo.webp": __vite_glob_0_19,
  "/assets/catalogo/catalogo-bouquet-grande-azul.webp": __vite_glob_0_20,
  "/assets/catalogo/catalogo-bouquet-grande-negro.webp": __vite_glob_0_21,
  "/assets/catalogo/catalogo-bouquet-grande-rosa.webp": __vite_glob_0_22,
  "/assets/catalogo/catalogo-bouquet-mini-floral.webp": __vite_glob_0_23,
  "/assets/catalogo/catalogo-bouquet-pequeno-rosa.webp": __vite_glob_0_24,
  "/assets/catalogo/catalogo-bouquet-pequeno-verde.webp": __vite_glob_0_25,
  "/assets/catalogo/catalogo-bouquet-primaveral-amarillo.webp": __vite_glob_0_26,
  "/assets/catalogo/catalogo-buho-leyendo.webp": __vite_glob_0_27,
  "/assets/catalogo/catalogo-caja-de-velas-de-peticion.webp": __vite_glob_0_28,
  "/assets/catalogo/catalogo-corazon-de-margarita.webp": __vite_glob_0_29,
  "/assets/catalogo/catalogo-corazon-tejido-grande.webp": __vite_glob_0_30,
  "/assets/catalogo/catalogo-corazon-tejido-pequeno.webp": __vite_glob_0_31,
  "/assets/catalogo/catalogo-corazones-con-rosas.webp": __vite_glob_0_32,
  "/assets/catalogo/catalogo-figura-de-flor-o-mariposa.webp": __vite_glob_0_33,
  "/assets/catalogo/catalogo-figura-de-flor-u-hojas.webp": __vite_glob_0_34,
  "/assets/catalogo/catalogo-figura-de-frutas.webp": __vite_glob_0_35,
  "/assets/catalogo/catalogo-flor-de-margarita.webp": __vite_glob_0_36,
  "/assets/catalogo/catalogo-flor-de-peonia.webp": __vite_glob_0_37,
  "/assets/catalogo/catalogo-flor-de-rosa-o-peonia.webp": __vite_glob_0_38,
  "/assets/catalogo/catalogo-jardin-de-suculentas-con-base-redonda.webp": __vite_glob_0_39,
  "/assets/catalogo/catalogo-margaritas-triple.webp": __vite_glob_0_40,
  "/assets/catalogo/catalogo-mini-flor-de-peonia.webp": __vite_glob_0_41,
  "/assets/catalogo/catalogo-set-gnomo-timido-navideno.webp": __vite_glob_0_42,
  "/assets/catalogo/catalogo-set-papa-noel-manzana-navideno.webp": __vite_glob_0_43,
  "/assets/catalogo/catalogo-set-papa-noel-regalos-navideno.webp": __vite_glob_0_44,
  "/assets/catalogo/catalogo-set-virgen-de-guadalupe-con-figura.webp": __vite_glob_0_45,
  "/assets/catalogo/catalogo-set-virgen-de-guadalupe-con-flores.webp": __vite_glob_0_46,
  "/assets/catalogo/catalogo-suculentas-pequenas.webp": __vite_glob_0_47,
  "/assets/catalogo/catalogo-tableta-aromatizada.webp": __vite_glob_0_48,
  "/assets/catalogo/catalogo-vela-en-envase-corazon-con-figura.webp": __vite_glob_0_49,
  "/assets/catalogo/catalogo-vela-en-envase-grande-con-figura.webp": __vite_glob_0_50,
  "/assets/catalogo/catalogo-vela-en-envase-mini-con-flor.webp": __vite_glob_0_51,
  "/assets/catalogo/catalogo-vela-en-envase-super-grande-con-figura.webp": __vite_glob_0_52,
  "/assets/catalogo/catalogo-vela-en-frasco-de-metal-blanco.webp": __vite_glob_0_53,
  "/assets/catalogo/catalogo-vela-en-frasco-de-metal-estampado.webp": __vite_glob_0_54,
  "/assets/catalogo/catalogo-vela-en-frasco-de-metal-negro.webp": __vite_glob_0_55,
  "/assets/catalogo/catalogo-virgen-de-guadalupe.webp": __vite_glob_0_56,
  "/assets/catalogo/catalogo-virgen-maria-pequena.webp": __vite_glob_0_57,
  "/assets/catalogo/cesta-hortensia.webp": __vite_glob_0_58,
  "/assets/catalogo/cilindro-burbujas.webp": __vite_glob_0_59,
  "/assets/catalogo/cilindro-corazones.webp": __vite_glob_0_60,
  "/assets/catalogo/corazones-apilados.webp": __vite_glob_0_61,
  "/assets/catalogo/cubo-burbujas.webp": __vite_glob_0_62,
  "/assets/catalogo/cubo-flores.webp": __vite_glob_0_63,
  "/assets/catalogo/flor-loto.webp": __vite_glob_0_64,
  "/assets/catalogo/frangipani-triple.webp": __vite_glob_0_65,
  "/assets/catalogo/geometricas.webp": __vite_glob_0_66,
  "/assets/catalogo/gnomo-regalos.webp": __vite_glob_0_67,
  "/assets/catalogo/gnomo-timido.webp": __vite_glob_0_68,
  "/assets/catalogo/jardin-suculentas.webp": __vite_glob_0_69,
  "/assets/catalogo/oso-globos.webp": __vite_glob_0_70,
  "/assets/catalogo/osos.webp": __vite_glob_0_71,
  "/assets/catalogo/ovejita-corbatin.webp": __vite_glob_0_72,
  "/assets/catalogo/papa-noel-manzana.webp": __vite_glob_0_73,
  "/assets/catalogo/pastel-crema.webp": __vite_glob_0_74,
  "/assets/catalogo/ramo-margarita-girasol.webp": __vite_glob_0_75,
  "/assets/catalogo/ramo-peonias.webp": __vite_glob_0_76,
  "/assets/catalogo/ramo-tulipanes-grande.webp": __vite_glob_0_77,
  "/assets/catalogo/ramo-tulipanes.webp": __vite_glob_0_78,
  "/assets/catalogo/sagrada-familia-catolica.webp": __vite_glob_0_79,
  "/assets/catalogo/sagrada-familia-doble.webp": __vite_glob_0_80,
  "/assets/catalogo/vasos.webp": __vite_glob_0_81,
  "/assets/catalogo/virgen-con-nino.webp": __vite_glob_0_82,
  "/assets/catalogo/virgen-rezando.webp": __vite_glob_0_83
});
function sheetKey(key) {
  if (key.startsWith("geometrica-")) return "geometricas";
  if (key.startsWith("vaso-")) return "vasos";
  if (key === "oso-floral" || key === "oso-corazon") return "osos";
  return key;
}
function catalogPhoto(key) {
  return sheets["/assets/catalogo/" + sheetKey(key) + ".webp"] || "";
}
const frames = {
  "arbol-floral": [11, 17, 61],
  "arbol-navidad": [3, 5, 59],
  "balon-futbol": [7, 23, 55],
  "bouquet-azul-navideno": [6, 10, 61],
  "bouquet-mediano-blanco": [6, 8, 61],
  "bouquet-mediano-floral": [1, 9, 66],
  "bouquet-mediano-lila": [0.7, 4, 66],
  "bouquet-mediano-rojo": [2, 10, 65],
  "bouquet-mini-rojo": [1, 8, 66],
  "bouquet-rojo-navideno": [5, 14, 60],
  "burbujas-mediana": [16, 23, 55],
  "burbujas-redondo": [16, 24, 53],
  "caja-rosas": [16, 20, 55],
  "calabaza-halloween": [11, 14, 50],
  "calcetin-navidad": [6.5, 13.2, 51.5],
  "casa-pesebre": [8, 18, 61],
  "catalogo-angel-de-alas-abiertas": [12, 12, 53],
  "catalogo-bouquet-amanecer": [10, 12, 57],
  "catalogo-bouquet-canasta-floral": [4, 9, 60],
  "catalogo-bouquet-florero-floral-largo": [6, 10, 58],
  "catalogo-bouquet-grande-azul": [2, 9, 65],
  "catalogo-bouquet-grande-negro": [1, 11, 65],
  "catalogo-bouquet-grande-rosa": [1, 10, 66],
  "catalogo-bouquet-mini-floral": [4, 12, 62],
  "catalogo-bouquet-pequeno-rosa": [2, 10, 64],
  "catalogo-bouquet-pequeno-verde": [1, 9, 66],
  "catalogo-bouquet-primaveral-amarillo": [2.5, 8, 65],
  "catalogo-buho-leyendo": [23, 24, 51],
  "catalogo-caja-de-velas-de-peticion": [3, 10, 62],
  "catalogo-corazon-de-margarita": [19, 31, 31],
  "catalogo-corazon-tejido-grande": [9, 8, 56],
  "catalogo-corazon-tejido-pequeno": [14, 16, 49],
  "catalogo-corazones-con-rosas": [9, 12, 55],
  "catalogo-figura-de-flor-o-mariposa": [2, 5, 64],
  "catalogo-figura-de-flor-u-hojas": [1, 1, 63],
  "catalogo-figura-de-frutas": [3, 8, 60],
  "catalogo-flor-de-margarita": [4, 4, 57],
  "catalogo-flor-de-peonia": [12, 15, 51],
  "catalogo-flor-de-rosa-o-peonia": [2, 3, 66],
  "catalogo-jardin-de-suculentas-con-base-redonda": [4, 9, 61],
  "catalogo-margaritas-triple": [10, 11, 55],
  "catalogo-mini-flor-de-peonia": [20, 31, 27],
  "catalogo-set-gnomo-timido-navideno": [6, 16, 57],
  "catalogo-set-papa-noel-manzana-navideno": [7, 15, 57],
  "catalogo-set-papa-noel-regalos-navideno": [6, 16, 58],
  "catalogo-set-virgen-de-guadalupe-con-figura": [10, 11, 57],
  "catalogo-set-virgen-de-guadalupe-con-flores": [10, 12, 56],
  "catalogo-suculentas-pequenas": [4, 5, 61],
  "catalogo-tableta-aromatizada": [10, 11, 57],
  "catalogo-vela-en-envase-corazon-con-figura": [10, 14, 54],
  "catalogo-vela-en-envase-grande-con-figura": [8, 11, 56],
  "catalogo-vela-en-envase-mini-con-flor": [10, 14, 54],
  "catalogo-vela-en-envase-super-grande-con-figura": [12, 12, 54],
  "catalogo-vela-en-frasco-de-metal-blanco": [13, 9, 53],
  "catalogo-vela-en-frasco-de-metal-estampado": [8, 10, 55],
  "catalogo-vela-en-frasco-de-metal-negro": [4, 1, 60],
  "catalogo-virgen-de-guadalupe": [10, 12, 55],
  "catalogo-virgen-maria-pequena": [4, 25, 49],
  "cesta-hortensia": [0, 7, 72],
  "cilindro-burbujas": [10.3, 18.8, 62.8],
  "cilindro-corazones": [19, 20, 55],
  "corazones-apilados": [17, 14, 55],
  "cubo-burbujas": [10, 9, 50],
  "cubo-flores": [20, 27, 50],
  "flor-loto": [14, 25, 55],
  "frangipani-triple": [1, 7, 69],
  "geometricas": [7, 19, 65],
  "gnomo-regalos": [1, 2, 67],
  "gnomo-timido": [1, 2, 67],
  "jardin-suculentas": [0, 9, 72],
  "oso-globos": [3, 4, 68],
  "osos": [1, 2, 74],
  "ovejita-corbatin": [9, 10, 58],
  "papa-noel-manzana": [5, 6, 63],
  "pastel-crema": [20, 25, 52],
  "ramo-margarita-girasol": [13, 17, 59],
  "ramo-peonias": [1, 3, 70],
  "ramo-tulipanes-grande": [13, 19, 59],
  "ramo-tulipanes": [10, 19, 60],
  "sagrada-familia-catolica": [14, 22, 55],
  "sagrada-familia-doble": [11, 16, 60],
  "vasos": [0.6, 6.2, 98.8],
  "virgen-con-nino": [10, 16, 62],
  "virgen-rezando": [8, 13, 64],
  // Detalles de los modelos que comparten una misma ficha.
  "geometrica-flor-alta": [9, 32, 28],
  "geometrica-flor-mediana": [22.5, 36, 29],
  "geometrica-luna-alta": [34, 26, 33],
  "geometrica-estrella-alta": [50, 34, 23],
  "geometrica-estrella-baja": [6, 113.5, 24],
  "geometrica-piramide": [25, 60, 23],
  "geometrica-cristal": [37, 113.5, 24],
  "geometrica-luna-baja": [49, 52, 27],
  "oso-corazon": [67, 106.8, 28],
  "oso-floral": [3.4, 106.9, 28],
  "vaso-grande": [2, 63.3, 35.3],
  "vaso-mediano": [30.5, 71, 27.8],
  "vaso-pequeno": [54, 76, 23],
  "vaso-mini": [77.8, 78.5, 20.3]
};
const byUrl = /* @__PURE__ */ new Map();
for (const [key, frame] of Object.entries(frames)) {
  if (sheetKey(key) === key && catalogPhoto(key)) byUrl.set(catalogPhoto(key), frame);
}
function photoStyle(url, variant) {
  const frame = variant && catalogPhoto(variant) === url ? frames[variant] : byUrl.get(url);
  if (!frame) return;
  const [x, y, size] = frame;
  return {
    width: 1e4 / size + "%",
    left: -100 * x / size + "%",
    top: -100 * y / size + "%"
  };
}
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ProductPhoto",
  __ssrInlineRender: true,
  props: {
    src: {},
    alt: {},
    variant: {},
    contain: { type: Boolean },
    loading: {}
  },
  emits: ["error"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const frame = computed(() => photoStyle(props.src, props.variant));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({ class: "relative block overflow-hidden" }, _attrs))}><img${ssrRenderAttr("src", __props.src)}${ssrRenderAttr("alt", __props.alt)}${ssrRenderAttr("loading", __props.loading)} decoding="async" class="${ssrRenderClass(unref(frame) ? "absolute h-auto max-w-none" : ["h-full w-full", __props.contain ? "object-contain" : "object-cover"])}" style="${ssrRenderStyle(unref(frame))}"></span>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/elements/ProductPhoto.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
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
  { name: "Calcet\xEDn navide\xF1o", slug: "calcetin-navidad", price: 45e3 },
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
const fixedPhotoColors = {
  "arbol-navidad": "verde",
  "calcetin-navidad": "crema",
  "casa-pesebre": "crema"
};
const hasFixedPhoto = (slug) => !!fixedPhotoColors[slug];
const christmasColor = (slug) => {
  var _a;
  return (_a = fixedPhotoColors[slug]) != null ? _a : "rosa";
};
const candleImage = (modelSlug, colorSlug) => hasFixedPhoto(modelSlug) ? catalogPhoto(modelSlug) : `/images/velas/vela${modelSlug}${colorSlug}.png`;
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
    carrito: [],
    ultimoAgregado: null
  }),
  getters: {
    ventaTotal: (state) => state.carrito.reduce((total, item) => total + item.precio * item.cantidad, 0),
    totalProductos: (state) => state.carrito.reduce((total, item) => total + item.cantidad, 0)
  },
  actions: {
    agregarAlCarrito(producto, cantidad = 1) {
      var _a;
      const itemExistente = this.carrito.find((item) => item.id === producto.id);
      const momento = Date.now();
      if (itemExistente && ((_a = this.ultimoAgregado) == null ? void 0 : _a.id) === producto.id && momento - this.ultimoAgregado.momento < 850) return;
      this.ultimoAgregado = { id: producto.id, momento };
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
    const notice = ref(false);
    const lastItem = computed(() => carrito.value.find((item) => {
      var _a;
      return item.id === ((_a = store.ultimoAgregado) == null ? void 0 : _a.id);
    }));
    let timer;
    function dismiss() {
      clearTimeout(timer);
      notice.value = false;
    }
    function scheduleClose() {
      clearTimeout(timer);
      timer = setTimeout(dismiss, 3e3);
    }
    watch(() => store.ultimoAgregado, () => {
      notice.value = true;
      scheduleClose();
    });
    const money = (value) => new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(value);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      _push(`<!--[--><div class="fixed right-4 top-4 z-50 md:right-8 md:top-6" data-v-5ca40856><button class="relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-memora-mist bg-memora-violet text-white shadow-soft drop-shadow-md" aria-label="Carrito" data-v-5ca40856>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "ph:shopping-cart-simple-bold",
        class: "h-6 w-6"
      }, null, _parent));
      if (unref(totalProductos)) {
        _push(`<span class="count absolute -right-1 -top-1 min-w-6 rounded-full border-2 border-white bg-memora-ink px-1 text-sm font-bold text-white" data-v-5ca40856>${ssrInterpolate(unref(totalProductos))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</button></div>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (unref(notice) && unref(lastItem)) {
          _push2(`<aside class="notice fixed left-3 right-3 top-24 z-[90] mx-auto rounded-2xl border border-memora-mist bg-white p-4 text-memora-ink shadow-xl sm:left-auto sm:right-8 sm:w-[380px]" aria-label="Confirmaci\xF3n del carrito" data-v-5ca40856><div role="status" aria-live="polite" aria-atomic="true" class="flex items-center gap-3" data-v-5ca40856>`);
          if (unref(lastItem).imagen) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              src: unref(lastItem).imagen,
              alt: "",
              class: "h-16 w-16 shrink-0 rounded-xl"
            }, null, _parent));
          } else {
            _push2(`<!---->`);
          }
          _push2(`<div data-v-5ca40856><strong class="flex items-center gap-1 text-sm text-emerald-800" data-v-5ca40856>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "ph:check-circle-fill",
            class: "h-5 w-5"
          }, null, _parent));
          _push2(` Agregado al carrito</strong><p class="my-1 text-base font-bold leading-tight" data-v-5ca40856>${ssrInterpolate(unref(lastItem).nombre)}</p><p class="text-sm" data-v-5ca40856>`);
          if (unref(lastItem).opciones) {
            _push2(`<span data-v-5ca40856>${ssrInterpolate(unref(lastItem).opciones.color)} \xB7 </span>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`${ssrInterpolate(unref(lastItem).cantidad)} \xD7 ${ssrInterpolate(money(unref(lastItem).precio))}</p></div></div><div class="mt-3 flex items-center gap-2 text-sm font-bold" data-v-5ca40856><button class="flex-1 rounded-lg bg-memora-violet py-3 text-white" data-v-5ca40856>Ver carrito</button><button class="flex-1 py-3 text-memora-violet" data-v-5ca40856>Seguir comprando</button></div></aside>`);
        } else {
          _push2(`<!---->`);
        }
        if (unref(isOpen)) {
          _push2(`<div class="fixed inset-0 z-[100] flex items-center justify-center bg-memora-ink/35 backdrop-blur-sm" data-v-5ca40856><section class="relative flex h-[60vh] w-[94vw] flex-col overflow-hidden rounded-2xl bg-memora-violet p-5 text-white shadow-soft md:h-[65vh] md:w-[65vw] md:p-8 lg:w-[55vw] xl:max-w-[900px]" data-v-5ca40856><button class="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-memora-violet" aria-label="Cerrar carrito" data-v-5ca40856>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "ph:x-bold",
            class: "h-5 w-5"
          }, null, _parent));
          _push2(`</button>`);
          if (!unref(carrito).length) {
            _push2(`<div class="flex flex-1 flex-col items-center justify-center text-center" data-v-5ca40856><div class="relative flex h-36 w-36 items-center justify-center rounded-full bg-white/15" data-v-5ca40856><div class="flex h-24 w-24 items-center justify-center rounded-full bg-white text-memora-violet shadow-soft" data-v-5ca40856>`);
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
            _push2(`</div><p class="mt-6 text-3xl font-semibold text-white" data-v-5ca40856>Carrito vac\xEDo</p></div>`);
          } else {
            _push2(`<div class="flex min-h-0 flex-1 flex-col" data-v-5ca40856><h2 class="pr-14 text-3xl font-semibold" data-v-5ca40856>Tu carrito</h2><div class="mt-5 min-h-0 flex-1 space-y-3 overflow-y-auto pr-2" data-v-5ca40856><!--[-->`);
            ssrRenderList(unref(carrito), (item) => {
              _push2(`<article class="rounded-lg bg-white/95 p-3 text-memora-ink" data-v-5ca40856><div class="grid grid-cols-[76px_1fr_auto] items-center gap-3" data-v-5ca40856><div class="flex h-[68px] w-[68px] items-center justify-center overflow-hidden rounded-lg bg-memora-mist" data-v-5ca40856>`);
              if (item.imagen) {
                _push2(ssrRenderComponent(_sfc_main$1, {
                  src: item.imagen,
                  alt: item.nombre,
                  class: "h-full w-full"
                }, null, _parent));
              } else {
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "ph:flame-duotone",
                  class: "h-8 w-8 text-memora-violet"
                }, null, _parent));
              }
              _push2(`</div><div class="min-w-0" data-v-5ca40856><p class="break-words text-base font-bold" data-v-5ca40856>${ssrInterpolate(item.nombre)}</p>`);
              if (item.opciones) {
                _push2(`<div class="mt-1.5 flex flex-wrap gap-1.5" data-v-5ca40856><span class="rounded-full bg-[#F8D9DF] px-2.5 py-1 text-sm text-[#794052]" data-v-5ca40856>${ssrInterpolate(item.opciones.color)}</span><span class="rounded-full bg-[#DDEED8] px-2.5 py-1 text-sm text-[#3F6543]" data-v-5ca40856>${ssrInterpolate(item.opciones.forma)}</span></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<p class="text-sm text-memora-deep/70" data-v-5ca40856>${ssrInterpolate(item.cantidad)} x ${ssrInterpolate(money(item.precio))}</p></div><button class="text-memora-violet" aria-label="Eliminar" data-v-5ca40856>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "ph:x-circle",
                class: "h-6 w-6"
              }, null, _parent));
              _push2(`</button></div></article>`);
            });
            _push2(`<!--]--></div><div class="mt-5 flex items-center justify-between border-t border-white/30 pt-4 text-xl font-bold" data-v-5ca40856><span data-v-5ca40856>Total</span><span data-v-5ca40856>${ssrInterpolate(money(unref(ventaTotal)))}</span></div><button class="mt-4 w-full rounded-lg bg-white px-4 py-3 text-lg font-bold text-memora-violet" data-v-5ca40856> Confirmar compra </button></div>`);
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
const FloatingCartPopup = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5ca40856"]]);

export { FloatingCartPopup as F, UseDataEstore as U, _sfc_main$1 as _, christmasColor as a, candleModels as b, catalogPhoto as c, sheetKey as d, candleColors as e, formatCandlePrice as f, candleImage as g, hasFixedPhoto as h, shapeGroups as s, useEssenceStore as u };
//# sourceMappingURL=FloatingCartPopup-CrE1gPIC.mjs.map
