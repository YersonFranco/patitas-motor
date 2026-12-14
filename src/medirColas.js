const assert = require('node:assert/strict');
const Cola = require('./estructuras/Cola');

const cantidad = 100000;

function crearTurno(numero) {
  return {
    mascota: `Mascota ${numero}`,
    tutor: `Tutor ${numero}`,
    horaLlegada: '08:00',
    motivo: 'Consulta general',
  };
}

const cola = new Cola();
let procesadosConNodos = 0;
console.time('Cola enlazada: encolar y desencolar 100.000 turnos');
for (let numero = 0; numero < cantidad; numero += 1) {
  cola.encolar(crearTurno(numero));
}
while (!cola.estaVacia()) {
  cola.desencolar();
  procesadosConNodos += 1;
}
console.timeEnd('Cola enlazada: encolar y desencolar 100.000 turnos');
assert.equal(procesadosConNodos, cantidad);

const arreglo = [];
let procesadosConArreglo = 0;
console.time('Arreglo push/shift: encolar y desencolar 100.000 turnos');
for (let numero = 0; numero < cantidad; numero += 1) {
  arreglo.push(crearTurno(numero));
}
while (arreglo.length > 0) {
  arreglo.shift();
  procesadosConArreglo += 1;
}
console.timeEnd('Arreglo push/shift: encolar y desencolar 100.000 turnos');
assert.equal(procesadosConArreglo, cantidad);

console.log('Ambas implementaciones procesaron los 100.000 turnos: OK');
