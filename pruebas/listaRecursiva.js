const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const { crearRegistroClinico } = require('../src/reporte');

function contarIterativamente(lista) {
  let cantidad = 0;
  let actual = lista.cabeza;
  while (actual !== null) {
    cantidad += 1;
    actual = actual.siguiente;
  }
  return cantidad;
}

function sumarCostoIterativamente(lista) {
  let total = 0;
  let actual = lista.cabeza;
  while (actual !== null) {
    total += typeof actual.dato.costo === 'number' ? actual.dato.costo : 0;
    actual = actual.siguiente;
  }
  return total;
}

const registro = crearRegistroClinico();
const resultadoEsperado = new Map([
  ['Lola', { cantidad: 3, costo: 275000, vacuna: 'Vacunación anual' }],
  ['Toby', { cantidad: 3, costo: 265000, vacuna: 'Vacunación anual' }],
  ['Mía', { cantidad: 2, costo: 280000, vacuna: null }],
]);

for (const [mascota, esperado] of resultadoEsperado) {
  const lista = registro.obtenerHistorial(mascota);
  assert.equal(lista.tamanioRecursivo(), contarIterativamente(lista));
  assert.equal(lista.tamanioRecursivo(), esperado.cantidad);
  assert.equal(lista.costoTotalRecursivo(), sumarCostoIterativamente(lista));
  assert.equal(lista.costoTotalRecursivo(), esperado.costo);

  const condicionVacuna = (atencion) => atencion.motivo.includes('Vacunación');
  const hallazgoIterativo = lista.buscar(condicionVacuna);
  const hallazgoRecursivo = lista.buscarRecursivo(condicionVacuna);
  assert.equal(hallazgoRecursivo?.dato.motivo ?? null, esperado.vacuna);
  assert.equal(hallazgoRecursivo?.dato ?? null, hallazgoIterativo?.dato ?? null);

  const salidaOriginal = console.log;
  const impresiones = [];
  console.log = (dato) => impresiones.push(dato);
  try {
    lista.imprimirAlReves();
  } finally {
    console.log = salidaOriginal;
  }

  const ordenEsperado = [];
  let actual = lista.cabeza;
  while (actual !== null) {
    ordenEsperado.unshift(actual.dato.motivo);
    actual = actual.siguiente;
  }
  assert.deepEqual(impresiones.map((atencion) => atencion.motivo), ordenEsperado);
}

const vacia = new ListaEnlazada();
assert.equal(vacia.tamanioRecursivo(), 0);
assert.equal(vacia.costoTotalRecursivo(), 0);
assert.equal(vacia.buscarRecursivo('no existe'), null);
const salidaOriginal = console.log;
const impresionesVacias = [];
console.log = (dato) => impresionesVacias.push(dato);
try {
  vacia.imprimirAlReves();
} finally {
  console.log = salidaOriginal;
}
assert.deepEqual(impresionesVacias, []);

const listaGrande = new ListaEnlazada();
for (let indice = 0; indice < 100000; indice += 1) {
  listaGrande.agregarAlFinal({ costo: 1 });
}

let resultadoDesbordamiento = 'La pila resolvió la recursión completa';
try {
  listaGrande.tamanioRecursivo();
} catch (error) {
  if (!(error instanceof RangeError)) {
    throw error;
  }
  resultadoDesbordamiento = 'RangeError: Maximum call stack size exceeded';
}

assert.equal(resultadoDesbordamiento.startsWith('RangeError:'), true);
console.log('Historiales iterativos/recursivos, salida inversa y lista de 100.000: OK');
console.log(`Resultado con 100.000 nodos: ${resultadoDesbordamiento}`);
