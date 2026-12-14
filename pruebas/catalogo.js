const assert = require('node:assert/strict');
const { catalogo, contarServicios, listarCatalogo, profundidad } = require('../src/catalogo');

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

console.log('Catálogo original (9 servicios, profundidad 3) y subcategoría dinámica: OK');
