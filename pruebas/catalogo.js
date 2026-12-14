const assert = require('node:assert/strict');
const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require('../src/dominio/catalogo');

assert.equal(contarServicios(catalogo), 9);
assert.equal(profundidad(catalogo), 3);

const salidaOriginal = [];
const consolaOriginal = console.log;
console.log = (linea) => salidaOriginal.push(linea);
try {
  listarCatalogo(catalogo);
} finally {
  console.log = consolaOriginal;
}
assert.equal(salidaOriginal.some((linea) => linea.includes('Consulta general: $60.000')), true);
assert.equal(salidaOriginal.some((linea) => linea.startsWith('  Consultas')), true);
assert.equal(salidaOriginal.some((linea) => linea.startsWith('    Especializada')), true);

const catalogoExtendido = structuredClone(catalogo);
const especializada = catalogoExtendido.subcategorias[0].subcategorias[0];
especializada.subcategorias.push({
  nombre: 'Oftalmología',
  servicios: [{ nombre: 'Examen ocular', precio: 95000 }],
  subcategorias: [],
});
assert.equal(contarServicios(catalogoExtendido), 10);
assert.equal(profundidad(catalogoExtendido), 4);

const salidaExtendida = [];
console.log = (linea) => salidaExtendida.push(linea);
try {
  listarCatalogo(catalogoExtendido);
} finally {
  console.log = consolaOriginal;
}
assert.equal(salidaExtendida.some((linea) => linea.includes('Examen ocular: $95.000')), true);

assert.deepEqual(buscarServicio(catalogo, 'Consulta general'), {
  nombre: 'Consulta general',
  precio: 60000,
});
assert.deepEqual(buscarServicio(catalogo, 'Gata'), { nombre: 'Gata', precio: 280000 });
assert.equal(buscarServicio(catalogo, 'Peluquería'), null);
assert.deepEqual(
  buscarServicio({
    servicios: [{ nombre: 'Coincidencia', precio: 1 }],
    get subcategorias() {
      throw new Error('La búsqueda debía detenerse al encontrar el servicio.');
    },
  }, 'Coincidencia'),
  { nombre: 'Coincidencia', precio: 1 },
);
assert.deepEqual(rutaDeServicio(catalogo, 'Consulta general'), [
  'Patitas', 'Consultas', 'Consulta general',
]);
assert.deepEqual(rutaDeServicio(catalogo, 'Gata'), [
  'Patitas', 'Cirugías', 'Esterilización', 'Gata',
]);
assert.equal(rutaDeServicio(catalogo, 'Peluquería'), null);

const cirugias = catalogo.subcategorias.find((categoria) => categoria.nombre === 'Cirugías');
assert.equal(precioPaquete(cirugias), 702000);
assert.equal(precioPaquete({ nombre: 'Vacío', servicios: [], subcategorias: [] }), 0);
assert.deepEqual(
  serviciosEnRango(catalogo, 80000, 150000).map(({ nombre }) => nombre),
  ['Consulta a domicilio', 'Dermatología', 'Cardiología', 'Con anestesia', 'Triple felina'],
);

console.log('Conteo, profundidad, listado, búsquedas, rutas, paquetes y rango del catálogo: OK');
