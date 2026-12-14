const assert = require('node:assert/strict');
const Editor = require('../src/dominio/Editor');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');

const pila = new Pila();
assert.equal(pila.estaVacia(), true);
assert.equal(pila.verTope(), null);
assert.equal(pila.desapilar(), null);
pila.apilar('primero');
pila.apilar('segundo');
assert.equal(pila.verTope(), 'segundo');
assert.equal(pila.tamanio(), 2);
assert.equal(pila.desapilar(), 'segundo');
assert.equal(pila.desapilar(), 'primero');
assert.equal(pila.estaVacia(), true);

const registro = new RegistroClinico();
const editor = new Editor(registro);
const atencionA = { motivo: 'A' };
const atencionB = { motivo: 'B' };
const atencionC = { motivo: 'C' };

function motivosActuales() {
  const historial = registro.obtenerHistorial('Lola');
  const motivos = [];
  let actual = historial?.cabeza ?? null;
  while (actual !== null) {
    motivos.push(actual.dato.motivo);
    actual = actual.siguiente;
  }
  return motivos;
}

function estadoPila(pilaDeAcciones) {
  const tope = pilaDeAcciones.verTope();
  return tope === null ? 'vacía' : `${tope.tipo} ${tope.atencion.motivo} (tamaño ${pilaDeAcciones.tamanio()})`;
}

assert.equal(editor.deshacer(), false);
assert.equal(editor.rehacer(), false);

editor.agregar('Lola', atencionA);
assert.deepEqual(motivosActuales(), ['A']);
console.log(`1. Agregar A | historial: A | deshacer: ${estadoPila(editor.pilaDeshacer)} | rehacer: ${estadoPila(editor.pilaRehacer)}`);

editor.agregar('Lola', atencionB);
assert.deepEqual(motivosActuales(), ['A', 'B']);
console.log(`2. Agregar B | historial: A, B | deshacer: ${estadoPila(editor.pilaDeshacer)} | rehacer: ${estadoPila(editor.pilaRehacer)}`);

assert.equal(editor.eliminar('Lola', (atencion) => atencion.motivo === 'A'), atencionA);
assert.deepEqual(motivosActuales(), ['B']);
console.log(`3. Eliminar A | historial: B | deshacer: ${estadoPila(editor.pilaDeshacer)} | rehacer: ${estadoPila(editor.pilaRehacer)}`);

assert.equal(editor.deshacer(), true);
assert.deepEqual(motivosActuales(), ['A', 'B']);
console.log(`4. Deshacer | historial: A, B | deshacer: ${estadoPila(editor.pilaDeshacer)} | rehacer: ${estadoPila(editor.pilaRehacer)}`);

assert.equal(editor.deshacer(), true);
assert.deepEqual(motivosActuales(), ['A']);
console.log(`5. Deshacer | historial: A | deshacer: ${estadoPila(editor.pilaDeshacer)} | rehacer: ${estadoPila(editor.pilaRehacer)}`);

assert.equal(editor.rehacer(), true);
assert.deepEqual(motivosActuales(), ['A', 'B']);
console.log(`6. Rehacer | historial: A, B | deshacer: ${estadoPila(editor.pilaDeshacer)} | rehacer: ${estadoPila(editor.pilaRehacer)}`);

editor.agregar('Lola', atencionC);
assert.deepEqual(motivosActuales(), ['A', 'B', 'C']);
assert.equal(editor.pilaRehacer.estaVacia(), true);
console.log(`7. Agregar C | historial: A, B, C | deshacer: ${estadoPila(editor.pilaDeshacer)} | rehacer: ${estadoPila(editor.pilaRehacer)}`);

assert.equal(editor.rehacer(), false);
assert.deepEqual(motivosActuales(), ['A', 'B', 'C']);
console.log(`8. Rehacer | historial: A, B, C | deshacer: ${estadoPila(editor.pilaDeshacer)} | rehacer: ${estadoPila(editor.pilaRehacer)}`);

assert.equal(editor.eliminar('Lola', (atencion) => atencion.motivo === 'inexistente'), null);
assert.equal(editor.deshacer(), true);
assert.equal(editor.deshacer(), true);
assert.equal(editor.deshacer(), true);
assert.equal(editor.deshacer(), false);
assert.equal(editor.rehacer(), true);
assert.deepEqual(motivosActuales(), ['A']);
assert.equal(editor.rehacer(), true);
assert.deepEqual(motivosActuales(), ['A', 'B']);
assert.equal(editor.rehacer(), true);
assert.deepEqual(motivosActuales(), ['A', 'B', 'C']);
assert.equal(editor.rehacer(), false);

const registroIntermedio = new RegistroClinico();
const editorIntermedio = new Editor(registroIntermedio);
const atencionPrimera = { motivo: 'Primera' };
const atencionCentro = { motivo: 'Centro' };
const atencionUltima = { motivo: 'Última' };
editorIntermedio.agregar('Toby', atencionPrimera);
editorIntermedio.agregar('Toby', atencionCentro);
editorIntermedio.agregar('Toby', atencionUltima);
assert.equal(editorIntermedio.eliminar('Toby', (atencion) => atencion.motivo === 'Centro'), atencionCentro);
assert.equal(editorIntermedio.deshacer(), true);
let actual = registroIntermedio.obtenerHistorial('Toby').cabeza;
assert.equal(actual.dato, atencionPrimera);
assert.equal(actual.siguiente.dato, atencionCentro);
assert.equal(actual.siguiente.siguiente.dato, atencionUltima);
assert.equal(editorIntermedio.rehacer(), true);
actual = registroIntermedio.obtenerHistorial('Toby').cabeza;
assert.equal(actual.dato, atencionPrimera);
assert.equal(actual.siguiente.dato, atencionUltima);

console.log('Pila LIFO, secuencia de deshacer/rehacer y pilas vacías: OK');
