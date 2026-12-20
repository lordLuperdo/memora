<script setup lang="ts">
import { bouquets } from '~/store/bouquets'
import { specials } from '~/store/specials'
import { candleModels, formatCandlePrice, shapeGroups } from '~/store/candles'
import { UseDataEstore } from '~/store/store'

const cart = UseDataEstore()
const categories = ['Todas', ...new Set([...specials.map(item => item.categoria), ...Object.keys(shapeGroups).filter(key => key !== 'Todas')])]
const selected = ref('Todas')
const search = ref('')
const limit = ref(6)
const added = ref('')
const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
const entries = [
  ...specials.map(product => ({ key: product.id, name: product.nombre, price: product.precio, detail: product.descripcion, groups: [product.categoria], product })),
  ...bouquets.map(product => ({ key: product.id, name: product.nombre, price: product.precio, detail: product.descripcion,
    groups: product.id.endsWith('-navideno') ? ['Navideñas', 'Bouquets'] : ['Bouquets'], product })),
  ...candleModels.map(model => ({ key: model.slug, name: model.name, price: model.price, detail: model.note || 'Elige color y aroma.',
    groups: Object.keys(shapeGroups).filter(group => group !== 'Todas' && shapeGroups[group].includes(model)), product: null }))
]
const results = computed(() => entries.filter(item =>
  (selected.value === 'Todas' || item.groups.includes(selected.value)) &&
  normalize(item.name + ' ' + item.groups.join(' ')).includes(normalize(search.value))
))
watch([selected, search], () => {
  limit.value = 6
  added.value = ''
})
function add(item: typeof entries[number]) {
  if (!item.product) return
  cart.agregarAlCarrito(item.product)
  added.value = item.name + ' se agregó al carrito. Total de artículos: ' + cart.totalProductos
}
</script>

<template>
  <section id="productos" class="mx-auto max-w-6xl px-5 py-10 md:px-10" aria-labelledby="productos-title">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h2 id="productos-title" class="font-brand text-4xl font-bold text-memora-ink md:text-5xl">Nuestro catálogo</h2>
      <input v-model="search" type="search" placeholder="Buscar por nombre o categoría" aria-label="Buscar productos"
        class="w-full rounded-full border border-memora-violet/40 bg-white px-5 py-3 sm:w-80">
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
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article v-for="item in results.slice(0, limit)" :key="item.key" class="flex flex-col rounded-2xl bg-white p-5 shadow-soft">
        <p class="text-xs font-bold uppercase tracking-widest text-memora-violet">{{ item.groups.join(' · ') }}</p>
        <h3 class="mt-2 text-xl font-bold text-memora-ink">{{ item.name }}</h3>
        <p v-if="item.detail" class="mb-2 text-sm">{{ item.detail }}</p>
        <div class="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <b>{{ item.price === null ? 'Precio por confirmar' : formatCandlePrice(item.price) }}</b>
          <button v-if="item.product" :aria-label="'Agregar ' + item.name" class="rounded-lg bg-memora-violet px-4 py-2 font-bold text-white" @click="add(item)">Agregar</button>
          <NuxtLink v-else :to="{ path: '/veladetail', query: { forma: item.key } }" class="font-bold text-memora-violet underline">Personalizar</NuxtLink>
        </div>
      </article>
    </div>
    <p v-if="!results.length">Prueba con otro nombre o selecciona Todas.</p>
    <p role="status" class="mt-3 text-center font-bold text-memora-violet">{{ added }}</p>
    <button v-if="results.length > limit" class="mx-auto mt-4 block rounded-full border border-memora-violet px-5 py-2 font-bold text-memora-violet" @click="limit += 12">Ver más productos</button>
  </section>
</template>

