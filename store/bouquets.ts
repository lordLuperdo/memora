import type { CartItem } from './store'

export const bouquets: Omit<CartItem, 'cantidad'>[] = [
  { id: 'bouquet-mini-rojo', nombre: 'Bouquet Mini Rojo', descripcion: 'Un pequeño detalle con cinco flores aromatizadas.', precio: 30000, imagen: '/images/bouquets/mini-rojo-producto.png' },
  { id: 'bouquet-mediano-rojo', nombre: 'Bouquet Mediano Rojo', descripcion: 'Una flor grande y cuatro medianas para regalar con amor.', precio: 55000, imagen: '/images/bouquets/mediano-rojo-producto.png' },
  { id: 'bouquet-mediano-lila', nombre: 'Bouquet Mediano Lila', descripcion: 'Cinco flores medianas y cuatro pequeñas en tonos lila.', precio: 70000, imagen: '/images/bouquets/mediano-lila-producto.png' },
  { id: 'bouquet-mediano-blanco', nombre: 'Bouquet Mediano Blanco', descripcion: 'Una flor grande y ocho medianas aromatizadas.', precio: 90000, imagen: '/images/bouquets/mediano-blanco-producto.png' },
  { id: 'bouquet-mediano-floral', nombre: 'Bouquet Mediano Floral', descripcion: 'Un arreglo de una flor grande y siete medianas.', precio: 90000, imagen: '/images/bouquets/mediano-floral-producto.png' },
  { id: 'bouquet-rojo-navideno', nombre: 'Bouquet Rojo Navideño', descripcion: 'Una flor grande y cinco pequeñas con espíritu navideño.', precio: 60000, imagen: '/images/bouquets/rojo-navideno-producto.png' },
  { id: 'bouquet-azul-navideno', nombre: 'Bouquet Azul Navideño', descripcion: 'Una flor mediana y seis pequeñas para celebrar y regalar.', precio: 50000, imagen: '/images/bouquets/azul-navideno-producto.png' }
]

