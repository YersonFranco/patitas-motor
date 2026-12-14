const assert = require('node:assert/strict');
const ListaEnlazada = require('./estructuras/ListaEnlazada');
const Nodo = require('./estructuras/Nodo');

function comprobarEstado(lista, cabezaEsperada, colaEsperada, tamañoEsperado) {
  assert.equal(lista.cabeza?.dato ?? null, cabezaEsperada);
  assert.equal(lista.cola?.dato ?? null, colaEsperada);
  assert.equal(lista.tamaño, tamañoEsperado);

  if (tamañoEsperado === 0) {
    assert.equal(lista.cabeza, null);
    assert.equal(lista.cola, null);
  } else {
    assert.equal(lista.cola.siguiente, null);
  }

  if (tamañoEsperado === 1) {
    assert.equal(lista.cabeza, lista.cola);
  }
}

const vacia = new ListaEnlazada();
assert.equal(vacia.buscar('A'), null);
assert.equal(vacia.eliminar('A'), null);
comprobarEstado(vacia, null, null, 0);
console.log('Lista vacía: buscar y eliminar sin cambios: OK');

const unica = new ListaEnlazada();
const nodoUnico = unica.agregarAlFinal('A');
assert.equal(unica.buscar('A'), nodoUnico);
comprobarEstado(unica, 'A', 'A', 1);

const nodoB = unica.insertarDespues(nodoUnico, 'B');
assert.equal(nodoUnico.siguiente, nodoB);
comprobarEstado(unica, 'A', 'B', 2);

assert.equal(unica.eliminar('B'), nodoB);
comprobarEstado(unica, 'A', 'A', 1);
assert.equal(unica.eliminar('A'), nodoUnico);
comprobarEstado(unica, null, null, 0);
console.log('Nodo único: búsqueda, inserción posterior, borrar cola y último nodo: OK');

const lista = new ListaEnlazada();
const nodoA = lista.agregarAlFinal('A');
const nodoCentro = lista.agregarAlFinal('B');
const nodoC = lista.agregarAlFinal('C');
assert.equal(lista.buscar((dato) => dato === 'B'), nodoCentro);
comprobarEstado(lista, 'A', 'C', 3);

const nodoCola = lista.insertarDespues(nodoC, 'D');
assert.equal(lista.cola, nodoCola);
comprobarEstado(lista, 'A', 'D', 4);

const nodoMedio = lista.insertarDespues(nodoCentro, 'X');
assert.equal(nodoCentro.siguiente, nodoMedio);
assert.equal(nodoMedio.siguiente, nodoC);
comprobarEstado(lista, 'A', 'D', 5);

assert.equal(lista.insertarDespues(new Nodo('ajeno'), 'Z'), null);
comprobarEstado(lista, 'A', 'D', 5);

assert.equal(lista.eliminar('A'), nodoA);
comprobarEstado(lista, 'B', 'D', 4);
assert.equal(lista.eliminar('D'), nodoCola);
comprobarEstado(lista, 'B', 'C', 3);
assert.equal(lista.eliminar('no existe'), null);
comprobarEstado(lista, 'B', 'C', 3);
assert.equal(lista.eliminar('X'), nodoMedio);
comprobarEstado(lista, 'B', 'C', 2);
console.log('Lista con varios nodos: buscar, insertar en medio/cola y borrar cabeza/cola/medio: OK');
console.log('Referencias de nodos eliminados desconectadas: OK');
