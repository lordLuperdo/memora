import { defineStore } from 'pinia'

export const useEssenceStore = defineStore('memora-essences', {
  state: () => ({
    essences: [
      { id: 'florales', nombre: 'Florales', icono: '🌸', descripcion: 'Delicadas y románticas.', color: '#B287A3' },
      { id: 'citricas', nombre: 'Cítricas', icono: '🍋', descripcion: 'Frescas y revitalizantes.', color: '#DEAC23' },
      { id: 'frutales', nombre: 'Frutales', icono: '🍓', descripcion: 'Dulces y envolventes.', color: '#D17A68' },
      { id: 'amaderables', nombre: 'Amaderables', icono: '🪵', descripcion: 'Cálidas y sofisticadas.', color: '#996441' }
    ]
  })
})
