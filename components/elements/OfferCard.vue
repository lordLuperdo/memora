<script setup lang="ts">
import { specials } from '~/store/specials'
import logo from '~/components/ui/imgs/logo.png'
import { shapeGroups, candleImage, formatCandlePrice } from '~/store/candles'
import { bouquets } from '~/store/bouquets'
import { UseDataEstore } from '~/store/store'

const cart = UseDataEstore()
const slides = [
  ...shapeGroups.Navideñas.map(model => {
    const color = model.slug.includes('gnomo-timido') || model.slug === 'arbol-navidad' ? 'verde'
      : model.slug === 'casa-pesebre' ? 'crema' : 'rojo'
    return {
      nombre: model.name, precio: model.price, imagen: candleImage(model.slug, color),
      query: { forma: model.slug, color }
    }
  }),
  ...specials.filter(item => item.categoria === 'Navideñas').map(item => ({ ...item, query: null })),
  ...bouquets.filter(item => item.id.endsWith('-navideno')).map(item => ({ ...item, query: null }))
]
const index = ref(slides.findIndex(item => item.query?.forma === 'papa-noel-manzana'))
const current = computed(() => slides[index.value])
const change = (step: number) => {
  index.value = (index.value + step + slides.length) % slides.length
}
let start: Touch | undefined
function swipe(event: TouchEvent) {
  if (!start) return
  const end = event.changedTouches[0]
  const dx = end.clientX - start.clientX
  if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY))) change(dx < 0 ? 1 : -1)
  start = undefined
}
function add() {
  const item = current.value
  if (item.query === null) {
    cart.agregarAlCarrito(item)
  } else if (item.precio !== null) {
    cart.agregarAlCarrito({
      id: 'navidad-' + item.query.forma, nombre: item.nombre + ' (' + item.query.color + ')', imagen: item.imagen,
      precio: item.precio, descripcion: 'Vela navideña · ' + item.query.color
    })
  }
}
</script>

<template>
  <section id="oferta" aria-label="Velas navideñas" aria-roledescription="carrusel"
    class="bg-gradient-to-b from-memora-mist to-[#F0FAFF] px-4 pb-12 pt-6 text-center text-memora-ink"
    @keydown.left.prevent="change(-1)" @keydown.right.prevent="change(1)">
    <img :src="logo" class="mx-auto w-36 md:w-44" alt="Memora">
    <p class="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-memora-violet">✦ Promo de la semana ✦</p>
    <h1 class="mt-3 font-brand text-4xl font-bold md:text-6xl">Velas navideñas</h1>
    <div class="mx-auto mt-6 flex max-w-xl items-center justify-between gap-2">
      <button aria-label="Anterior" class="arrow" @click="change(-1)"><Icon name="ph:caret-left-bold" /></button>
      <div class="aspect-square w-full min-w-0 max-w-sm touch-pan-y overflow-hidden rounded-[2rem] bg-white shadow-soft"
        @touchstart.passive="start = $event.touches[0]" @touchend.passive="swipe">
        <img :key="current.imagen" :src="current.imagen" :alt="current.nombre" class="h-full w-full object-contain">
      </div>
      <button aria-label="Siguiente" class="arrow" @click="change(1)"><Icon name="ph:caret-right-bold" /></button>
    </div>
    <div class="my-3 flex justify-center">
      <button v-for="(item, i) in slides" :key="item.nombre" :aria-label="'Ver ' + item.nombre"
        :aria-pressed="index === i" class="p-1.5 sm:p-2" @click="index = i">
        <span class="block h-2 rounded-full bg-memora-violet transition-all" :class="index === i ? 'w-6' : 'w-2 opacity-30'" />
      </button>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p v-if="current.query === null && current.nombre.startsWith('Set ')" class="text-sm">Incluye base de cerámica y empaque. Imagen de la vela individual.</p>
      <h2 class="text-2xl font-bold">{{ current.nombre }}</h2>
      <p class="mt-1 text-xl font-bold text-memora-violet">{{ current.precio === null ? 'Precio por confirmar' : formatCandlePrice(current.precio) }}</p>
    </div>
    <div class="mt-5 flex flex-wrap justify-center gap-2">
      <button v-if="current.precio !== null" class="rounded-lg bg-memora-violet px-4 py-3 font-bold text-white" @click="add">Agregar al carrito</button>
      <NuxtLink v-if="current.query" :to="{ path: '/veladetail', query: current.query }"
        class="rounded-lg border border-memora-violet px-4 py-3 font-bold text-memora-violet">Personalizar</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.arrow {
  @apply flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-xl text-memora-violet shadow-soft hover:bg-memora-violet hover:text-white;
}
</style>

