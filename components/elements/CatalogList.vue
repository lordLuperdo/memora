<script setup lang="ts">
import ProductPhoto from './ProductPhoto.vue'
import { catalogPhoto, sheetKey } from '~/store/catalogPhotos'
import { bouquets } from '~/store/bouquets'
import { specials } from '~/store/specials'
import { candleModels, formatCandlePrice, shapeGroups } from '~/store/candles'
import { UseDataEstore } from '~/store/store'

const cart = UseDataEstore()
const categories = ['Todas', ...new Set([...specials.map(item => item.categoria), ...Object.keys(shapeGroups).filter(key => key !== 'Todas')])]
const selected = ref('Todas')
const search = ref('')
const limit = ref(8)
const collection = ref(false)
const viewer = ref<HTMLDialogElement>()
const active = ref<{ image: string; name: string; key: string }>()
async function enlarge(item: NonNullable<typeof active.value>) {
  collection.value = false
  active.value = item
  await nextTick()
  viewer.value?.showModal()
}
const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
const entries = [
  ...specials.map(product => ({ image: product.imagen || '', key: product.id, name: product.nombre, price: product.precio, detail: product.descripcion, groups: [product.categoria], product })),
  ...bouquets.map(product => ({ image: product.imagen || '', key: product.id, name: product.nombre, price: product.precio, detail: product.descripcion,
    groups: product.id.endsWith('-navideno') ? ['Navideñas', 'Bouquets'] : ['Bouquets'], product })),
  ...candleModels.map(model => ({ image: catalogPhoto(model.slug), key: model.slug, name: model.name, price: model.price, detail: model.note || 'Elige color y aroma.',
    groups: Object.keys(shapeGroups).filter(group => group !== 'Todas' && shapeGroups[group].includes(model)), product: null }))
].sort((a, b) => Number(!!b.image) - Number(!!a.image))
const results = computed(() => entries.filter(item =>
  (selected.value === 'Todas' || item.groups.includes(selected.value)) &&
  normalize(item.name + ' ' + item.groups.join(' ')).includes(normalize(search.value))
))
watch([selected, search], () => {
  limit.value = 8
})
function add(item: typeof entries[number]) {
  if (!item.product) return
  cart.agregarAlCarrito(item.product)
}
</script>

<template>
  <section id="productos" class="mx-auto max-w-6xl px-3 py-10 md:px-10" aria-labelledby="productos-title">
    <div class="flex flex-wrap items-center justify-between gap-4 sm:pr-24 xl:pr-0">
      <h2 id="productos-title" class="font-brand text-3xl font-bold text-memora-ink min-[370px]:text-4xl md:text-5xl">Nuestro catálogo</h2>
      <input v-model="search" type="search" placeholder="Buscar por nombre o categoría" aria-label="Buscar productos"
        class="w-full scroll-mt-24 rounded-full border border-memora-violet/40 bg-white px-5 py-3 sm:w-80">
    </div>
    <div class="my-5 flex flex-wrap gap-2" role="group" aria-label="Categorías de productos">
      <button v-for="category in categories" :key="category" :aria-pressed="selected === category"
        class="rounded-full border border-memora-violet px-3 py-2 text-sm font-bold"
        :class="selected === category ? 'bg-memora-violet text-white' : 'bg-white text-memora-violet'"
        @click="selected = category">{{ category }}</button>
    </div>
    <div class="mb-4 flex flex-wrap justify-between gap-2 text-sm">
      <span aria-live="polite">{{ results.length }} {{ results.length === 1 ? 'producto' : 'productos' }}</span>
      <a href="https://wa.me/c/573124204011" target="_blank" rel="noopener noreferrer" class="font-bold text-memora-violet underline">Ver fotos en WhatsApp ↗</a>
    </div>
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
      <article v-for="item in results.slice(0, limit)" :key="item.key" class="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-white shadow-soft">
        <button v-if="item.image" type="button" :aria-label="'Ampliar foto de ' + item.name"
          class="relative block aspect-square w-full shrink-0 overflow-hidden bg-memora-cream" @click="enlarge(item)">
          <ProductPhoto :src="item.image" :alt="item.name" :variant="item.key" loading="lazy" class="h-full w-full" />
          <span class="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-memora-ink"><Icon name="ph:magnifying-glass-plus-bold" /></span>
        </button>
        <div v-else class="flex aspect-square w-full shrink-0 flex-col items-center justify-center gap-2 bg-memora-cream text-sm text-memora-ink">
          <Icon name="ph:image-square-duotone" class="h-8 w-8" />
          <span>Foto pendiente</span>
        </div>
        <div class="flex flex-1 flex-col p-3 sm:p-4">
          <p class="text-[11px] font-bold uppercase tracking-wide text-memora-violet">{{ item.groups.join(' · ') }}</p>
          <h3 class="my-2 text-lg font-bold leading-tight text-memora-ink sm:text-xl">{{ item.name }}</h3>
          <p v-if="item.detail" class="mb-3 text-sm leading-snug">{{ item.detail }}</p>
          <b class="mt-auto mb-3 text-base">{{ item.price === null ? 'Precio por confirmar' : formatCandlePrice(item.price) }}</b>
          <button v-if="item.product" :aria-label="'Agregar ' + item.name" class="action bg-memora-violet text-white" @click="add(item)">
            <Icon name="ph:shopping-cart-simple-bold" /> Agregar
          </button>
          <NuxtLink v-else :to="{ path: '/veladetail', query: { forma: item.key } }" class="action border border-memora-violet text-memora-violet">Personalizar</NuxtLink>
        </div>
      </article>
    </div>
    <p v-if="!results.length">Prueba con otro nombre o selecciona Todas.</p>
    <button v-if="results.length > limit" class="mx-auto mt-4 block rounded-full border border-memora-violet px-5 py-2 font-bold text-memora-violet" @click="limit += 12">Ver más productos</button>
    <dialog ref="viewer" aria-label="Foto del producto" class="m-auto w-[92vw] max-w-lg rounded-2xl bg-white p-3 text-memora-ink backdrop:bg-black/60" @click.self="viewer?.close()">
      <div v-if="active">
        <div class="mb-3 flex items-center justify-between gap-2">
          <h3 class="text-xl font-bold">{{ active.name }}</h3>
          <button aria-label="Cerrar foto" class="h-10 w-10 shrink-0 rounded-full bg-memora-mist" @click="viewer?.close()">✕</button>
        </div>
        <div class="relative mx-auto aspect-square w-full max-w-[65dvh] overflow-hidden rounded-xl">
          <ProductPhoto :src="active.image" :alt="active.name" :variant="collection ? undefined : active.key" class="h-full w-full" />
        </div>
        <button v-if="sheetKey(active.key) !== active.key" type="button" class="mx-auto mt-2 block px-4 py-2 font-bold text-memora-violet underline" @click="collection = !collection">
          {{ collection ? 'Ver modelo' : 'Ver colección completa' }}
        </button>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.action { @apply flex min-h-11 w-full items-center justify-center gap-1 rounded-lg text-sm font-bold; }
#productos :is(p, button, a, input, b, span) { font-family: Arial, sans-serif !important; }
</style>
