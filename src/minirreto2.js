const assert = require('node:assert/strict');
const ListaEnlazada = require('./estructuras/ListaEnlazada');

const historial = new ListaEnlazada();

assert.equal(historial.cabeza, null);
assert.equal(historial.cola, null);
assert.equal(historial.tamaño, 0);

const primeraAtencion = { motivo: 'Vacunación anual', costo: 85000 };
const ultimaAtencion = { motivo: 'Limpieza dental', costo: 150000 };
const nuevaPrimeraAtencion = { motivo: 'Control de peso', costo: 40000 };

const nodoPrimero = historial.agregarAlFinal(primeraAtencion);
assert.equal(historial.cabeza, nodoPrimero);
assert.equal(historial.cola, nodoPrimero);
assert.equal(historial.tamaño, 1);
assert.equal(historial.cola.siguiente, null);

const nodoFinal = historial.agregarAlFinal(ultimaAtencion);
assert.equal(historial.cabeza, nodoPrimero);
assert.equal(historial.cola, nodoFinal);
assert.equal(historial.tamaño, 2);
assert.equal(nodoPrimero.siguiente, nodoFinal);
assert.equal(historial.cola.siguiente, null);

const nodoNuevoPrimero = historial.agregarAlInicio(nuevaPrimeraAtencion);
assert.equal(historial.cabeza, nodoNuevoPrimero);
assert.equal(historial.cola, nodoFinal);
assert.equal(historial.tamaño, 3);
assert.equal(nodoNuevoPrimero.siguiente, nodoPrimero);
assert.equal(historial.cola.siguiente, null);

let actual = historial.cabeza;
console.log('Historial después de agregar al final y al inicio:');
while (actual !== null) {
  console.log(`- ${actual.dato.motivo}: $${actual.dato.costo.toLocaleString('es-CO')}`);
  actual = actual.siguiente;
}

console.log(`Tamaño: ${historial.tamaño}`);
console.log(`La cabeza y la cola son el mismo nodo con un elemento: verificado.`);
console.log('Invariantes de cabeza, cola y tamaño: OK');
