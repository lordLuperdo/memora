<script setup lang="ts">
import { bouquets } from '~/store/bouquets'
import { UseDataEstore } from '~/store/store'

const cart = UseDataEstore()
const track = ref<HTMLElement | null>(null)
const canGoBack = ref(false)
const canGoForward = ref(true)
const announcement = ref('')
const money = (price: number) => new Intl.NumberFormat('es-CO', {
  style: 'currency', currency: 'COP', maximumFractionDigits: 0
}).format(price)

const updateNavigation = () => {
  const element = track.value
  if (!element) return
  canGoBack.value = element.scrollLeft > 2
  canGoForward.value = element.scrollLeft + element.clientWidth < element.scrollWidth - 2
}

const move = (direction: number) => {
  const element = track.value
  const card = element?.firstElementChild as HTMLElement | null
  if (!element || !card) return
  const gap = parseFloat(getComputedStyle(element).columnGap) || 0
  element.scrollBy({
    left: direction * (card.offsetWidth + gap),
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  })
}

const addBouquet = (bouquet: (typeof bouquets)[number]) => {
  cart.agregarAlCarrito(bouquet)
  announcement.value = `${bouquet.nombre} agregado al carrito. ${cart.totalProductos} productos en tu carrito.`
}

let observer: ResizeObserver | undefined
onMounted(() => {
  observer = new ResizeObserver(updateNavigation)
  if (track.value) observer.observe(track.value)
  updateNavigation()
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section id="bouquets" aria-labelledby="bouquets-title" class="bg-[#F0FAFF] py-12 md:py-16">
    <div class="mx-auto max-w-6xl px-5 md:px-8 lg:px-12">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <div class="max-w-xl">
          <p class="text-sm font-bold uppercase tracking-[0.22em] text-memora-violet">Flores que se convierten en recuerdos</p>
          <h2 id="bouquets-title" class="mt-3 font-brand text-4xl font-bold text-memora-ink md:text-5xl">Nuestros bouquets</h2>
          <p class="mt-3 text-lg text-memora-deep/75">Arreglos de flores en cera, listos para regalar y hacer especial cada momento.</p>
        </div>
        <div class="flex gap-3">
          <button aria-label="Ver bouquets anteriores" aria-controls="bouquets-track" :disabled="!canGoBack" class="flex h-11 w-11 items-center justify-center rounded-full border border-memora-violet text-memora-violet transition hover:bg-memora-violet hover:text-white disabled:cursor-default disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" @click="move(-1)">
            <Icon name="ph:arrow-left-bold" class="h-5 w-5" />
          </button>
          <button aria-label="Ver bouquets siguientes" aria-controls="bouquets-track" :disabled="!canGoForward" class="flex h-11 w-11 items-center justify-center rounded-full border border-memora-violet text-memora-violet transition hover:bg-memora-violet hover:text-white disabled:cursor-default disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" @click="move(1)">
            <Icon name="ph:arrow-right-bold" class="h-5 w-5" />
          </button>
        </div>
      </div>
      <ul id="bouquets-track" ref="track" aria-label="Bouquets disponibles" tabindex="0" class="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-memora-violet" @scroll.passive="updateNavigation">
        <li v-for="bouquet in bouquets" :key="bouquet.id" class="flex w-[85%] shrink-0 snap-start sm:w-[calc(50%_-_0.625rem)] lg:w-[calc(33.333%_-_0.834rem)]">
          <article class="flex w-full flex-col overflow-hidden rounded-2xl border border-memora-violet/10 bg-white shadow-sm">
            <div class="aspect-square overflow-hidden bg-memora-mist/30">
              <img :src="bouquet.imagen" :alt="bouquet.nombre" width="627" height="627" loading="lazy" class="h-full w-full object-contain">
            </div>
            <div class="flex flex-1 flex-col p-5">
              <h3 class="text-xl font-bold text-memora-ink">{{ bouquet.nombre }}</h3>
              <p class="mt-2 flex-1 text-base leading-relaxed text-memora-deep/75">{{ bouquet.descripcion }}</p>
              <p class="mt-5 text-2xl font-bold text-memora-violet">{{ money(bouquet.precio) }}</p>
              <button :aria-label="`Agregar ${bouquet.nombre} al carrito`" class="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-memora-ink px-4 py-3 font-bold text-white transition hover:bg-memora-violet focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-memora-violet" @click="addBouquet(bouquet)">
                <Icon name="ph:shopping-cart-simple-bold" class="h-5 w-5" />
                Agregar al carrito
              </button>
            </div>
          </article>
        </li>
      </ul>
      <p role="status" aria-live="polite" class="mt-2 min-h-6 text-sm font-bold text-memora-violet">{{ announcement }}</p>
    </div>
  </section>
</template>

