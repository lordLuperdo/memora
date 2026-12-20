import type { CartItem } from './store'
import { candleImage } from './candles'

type Product = Omit<CartItem, 'cantidad'> & { categoria: string }
function product(categoria: string, nombre: string, precio: number, descripcion = '', imagen?: string): Product {
  const id = 'catalogo-' + nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return { id, nombre, precio, descripcion, categoria, imagen }
}

// Referencias de venta directa en el catálogo de Velas.Memora.
export const specials = [
  product('Navideñas', 'Set Papá Noel regalos navideño', 65000, 'Con base de cerámica y empaque.', candleImage('gnomo-regalos', 'rojo')),
  product('Navideñas', 'Set Papá Noel manzana navideño', 75000, 'Con base de cerámica y empaque.', candleImage('papa-noel-manzana', 'verde')),
  product('Navideñas', 'Set Gnomo tímido navideño', 65000, 'Con base de cerámica y empaque.', candleImage('gnomo-timido', 'rojo')),
  product('Bouquets', 'Bouquet primaveral amarillo', 200000, 'Con base de cartón.'),
  product('Bouquets', 'Bouquet canasta floral', 160000, 'Canasta blanca pequeña.'),
  product('Bouquets', 'Bouquet mini floral', 30000, 'Seis flores en canasta de cemento.'),
  product('Bouquets', 'Bouquet Amanecer', 55000, 'Seis flores con base de cemento.'),
  product('Bouquets', 'Bouquet florero floral largo', 115000, 'Siete flores grandes en florero de cerámica.'),
  product('Bouquets', 'Bouquet pequeño verde', 45000, 'Una flor grande y seis pequeñas.'),
  product('Bouquets', 'Bouquet pequeño rosa', 50000, 'Una flor grande y seis pequeñas.'),
  product('Bouquets', 'Bouquet grande rosa', 95000, 'Cuatro flores grandes y cinco pequeñas.'),
  product('Bouquets', 'Bouquet grande negro', 95000, 'Cinco flores grandes y cuatro medianas.'),
  product('Bouquets', 'Bouquet grande azul', 110000, 'Una flor grande y quince pequeñas.'),
  product('Religiosas', 'Virgen María pequeña', 18000),
  product('Religiosas', 'Ángel de alas abiertas', 25000),
  product('Religiosas', 'Virgen de Guadalupe', 25000),
  product('Religiosas', 'Set Virgen de Guadalupe con figura', 65000),
  product('Religiosas', 'Set Virgen de Guadalupe con flores', 70000, 'Base de cemento, una flor grande y dos pequeñas.'),
  product('Envases', 'Vela en envase súper grande con figura', 75000),
  product('Envases', 'Vela en envase grande con figura', 45000),
  product('Envases', 'Vela en envase corazón con figura', 29000),
  product('Envases', 'Vela en envase mini con flor', 5000),
  product('Envases', 'Vela en frasco de metal negro', 20000, 'Con tapa de madera.'),
  product('Envases', 'Vela en frasco de metal estampado', 20000),
  product('Envases', 'Vela en frasco de metal blanco', 20000, 'Con tapa de madera.'),
  product('Florales', 'Jardín de suculentas con base redonda', 40000),
  product('Florales', 'Flor de margarita', 3500),
  product('Florales', 'Suculentas pequeñas', 1500),
  product('Florales', 'Flor de rosa o peonía', 6000),
  product('Florales', 'Mini flor de peonía', 1000),
  product('Florales', 'Figura de flor u hojas', 1000),
  product('Florales', 'Figura de flor o mariposa', 2500),
  product('Florales', 'Margaritas triple', 6000),
  product('Florales', 'Flor de peonía', 8500),
  product('Corazones', 'Corazones con rosas', 11000),
  product('Corazones', 'Corazón tejido pequeño', 7000),
  product('Corazones', 'Corazón tejido grande', 11000),
  product('Corazones', 'Corazón de margarita', 5500),
  product('Figuras', 'Búho leyendo', 40000),
  product('Figuras', 'Figura de frutas', 6500),
  product('Detalles', 'Caja de velas de petición', 15000, 'Cinco velas con texto.'),
  product('Detalles', 'Tableta aromatizada', 10000, 'Para perfumar espacios pequeños sin encender una vela.')
]
