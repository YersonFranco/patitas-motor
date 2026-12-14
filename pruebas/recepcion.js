const assert = require('node:assert/strict');
const Recepcion = require('../src/dominio/Recepcion');
const { simularManana } = require('../src/simulacion');

const recepcion = new Recepcion();
const generalUno = { mascota: 'Max', tipo: 'general' };
const generalDos = { mascota: 'Simón', tipo: 'general' };
const urgenciaUno = { mascota: 'Luna', tipo: 'urgencia' };
const urgenciaDos = { mascota: 'Kira', tipo: 'urgencia' };

recepcion.registrarLlegada(generalUno);
recepcion.registrarLlegada(generalDos);
recepcion.registrarLlegada(urgenciaUno);
recepcion.registrarLlegada(urgenciaDos);
assert.equal(recepcion.tamanio(), 4);
assert.equal(recepcion.llamarSiguiente(), urgenciaUno);
assert.equal(recepcion.llamarSiguiente(), urgenciaDos);
assert.equal(recepcion.llamarSiguiente(), generalUno);
assert.equal(recepcion.llamarSiguiente(), generalDos);
assert.equal(recepcion.llamarSiguiente(), null);
assert.equal(recepcion.estaVacia(), true);
assert.equal(recepcion.tamanio(), 0);
assert.throws(() => recepcion.registrarLlegada({ tipo: 'prioritario' }), TypeError);

const { resultados, promedios, registroClinico, correcciones, llamadaSalaVacia } = simularManana();
assert.deepEqual(
  resultados.map(({ mascota, horaAtencion, minutosEspera }) => [mascota, horaAtencion, minutosEspera]),
  [
    ['Toby', '08:00', 0],
    ['Luna', '08:20', 10],
    ['Kira', '08:40', 15],
    ['Rocky', '09:00', 0],
    ['Max', '09:20', 75],
    ['Simón', '09:40', 80],
    ['Nala', '10:00', 80],
  ],
);
assert.equal(promedios.urgencia, 25 / 3);
assert.equal(promedios.general, 58.75);
assert.equal(registroClinico.historiales.size, 7);
assert.equal(correcciones.length, 1);
assert.equal(correcciones[0].includes('asignó a Luna'), true);
assert.equal(llamadaSalaVacia, null);

for (const resultado of resultados) {
  const historial = registroClinico.obtenerHistorial(resultado.mascota);
  assert.equal(historial.tamaño, 1);
  assert.equal(historial.cabeza.dato.motivo, resultado.motivo);
  assert.equal(historial.cabeza.dato.horaAtencion, resultado.horaAtencion);
}

assert.equal(registroClinico.obtenerHistorial('Luna').cabeza.siguiente, null);
assert.equal(registroClinico.obtenerHistorial('Kira').cabeza.dato.motivo, 'Herida en pata');

console.log('Prioridad FIFO, siete historiales correctos, deshacer del error y sala vacía: OK');
