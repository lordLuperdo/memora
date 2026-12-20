<script setup lang="ts">
import { useEssenceStore } from '~/store/data'
import { storeToRefs } from 'pinia'
import CatalogList from '~/components/elements/CatalogList.vue'
import EssenceCard from '~/components/elements/EssenceCard.vue'
import FloatingCartPopup from '~/components/elements/FloatingCartPopup.vue'
import OfferCard from '~/components/elements/OfferCard.vue'
import PersonalizerCard from '~/components/elements/PersonalizerCard.vue'
import BouquetCarousel from '~/components/elements/BouquetCarousel.vue'


const essenceStore = useEssenceStore()
const { essences } = storeToRefs(essenceStore)
</script>

<template>
  <main class="min-h-screen bg-[#F0FAFF] text-memora-deep">
    <FloatingCartPopup />

    

    <OfferCard />

    <CatalogList />
    <BouquetCarousel />

    <section id="personaliza" class="-mt-px bg-[#F0FAFF] px-4 md:px-8 md:py-12 lg:px-12 lg:py-16">
        <PersonalizerCard />
        
     
    </section>

    <section id="catalogo" class="-mt-px bg-[#F0FAFF] py-14">
      <div class="mx-auto max-w-6xl px-5 md:px-8 lg:px-12">
        <div class="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p class="text-base font-bold uppercase tracking-[0.22em] text-memora-violet">MEMORA</p>
            <h2 class="mt-3 font-brand text-4xl font-bold text-memora-ink md:text-6xl">
              Conoce nuestras esencias
            </h2>
          </div>
          <NuxtLink to="/veladetail" class="w-fit rounded border border-memora-ink px-5 py-3 text-base font-bold text-memora-ink">
            Empieza a personalizar
          </NuxtLink>
        </div>

        <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <EssenceCard
            v-for="essence in essences"
            :key="essence.id"
            :nombre="essence.nombre"
            :descripcion="essence.descripcion"
            :color="essence.color"
            :icono="essence.icono"
          />
        </div>
      </div>
    </section>
  </main>
</template>

