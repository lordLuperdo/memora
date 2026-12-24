import { catalogPhoto } from './catalogPhotos'
import type { CartItem } from './store'

export const bouquets: Omit<CartItem, 'cantidad'>[] = [
  { id: 'bouquet-mini-rojo', nombre: 'Bouquet Mini Rojo', descripcion: 'Un pequeño detalle con cinco flores aromatizadas.', precio: 30000, imagen: catalogPhoto('bouquet-mini-rojo') },
  { id: 'bouquet-mediano-rojo', nombre: 'Bouquet Mediano Rojo', descripcion: 'Una flor grande y cuatro medianas para regalar con amor.', precio: 55000, imagen: catalogPhoto('bouquet-mediano-rojo') },
  { id: 'bouquet-mediano-lila', nombre: 'Bouquet Mediano Lila', descripcion: 'Cinco flores medianas y cuatro pequeñas en tonos lila.', precio: 70000, imagen: catalogPhoto('bouquet-mediano-lila') },
  { id: 'bouquet-mediano-blanco', nombre: 'Bouquet Mediano Blanco', descripcion: 'Una flor grande y ocho medianas aromatizadas.', precio: 90000, imagen: catalogPhoto('bouquet-mediano-blanco') },
  { id: 'bouquet-mediano-floral', nombre: 'Bouquet Mediano Floral', descripcion: 'Un arreglo de una flor grande y siete medianas.', precio: 90000, imagen: catalogPhoto('bouquet-mediano-floral') },
  { id: 'bouquet-rojo-navideno', nombre: 'Bouquet Rojo Navideño', descripcion: 'Una flor grande y cinco pequeñas con espíritu navideño.', precio: 60000, imagen: catalogPhoto('bouquet-rojo-navideno') },
  { id: 'bouquet-azul-navideno', nombre: 'Bouquet Azul Navideño', descripcion: 'Una flor mediana y seis pequeñas para celebrar y regalar.', precio: 50000, imagen: catalogPhoto('bouquet-azul-navideno') }
]
