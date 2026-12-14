const assert = require('node:assert/strict');
const Cola = require('../src/estructuras/Cola');

const turnos = new Cola();
assert.equal(turnos.estaVacia(), true);
assert.equal(turnos.tamanio(), 0);
assert.equal(turnos.verFrente(), null);
assert.equal(turnos.desencolar(), null);
assert.equal(turnos.frente, null);
assert.equal(turnos.final, null);

const turnoLola = { mascota: 'Lola', tutor: 'Ana', horaLlegada: '08:00', motivo: 'Vacunación anual' };
const turnoToby = { mascota: 'Toby', tutor: 'Luis', horaLlegada: '08:05', motivo: 'Control de vacunas' };
const turnoMia = { mascota: 'Mía', tutor: 'Sara', horaLlegada: '08:10', motivo: 'Control posquirúrgico' };
const turnoMax = { mascota: 'Max', tutor: 'Eva', horaLlegada: '08:15', motivo: 'Revisión de piel' };
const turnoLuna = { mascota: 'Luna', tutor: 'Raúl', horaLlegada: '08:20', motivo: 'Intoxicación' };

turnos.encolar(turnoLola);
assert.equal(turnos.frente, turnos.final);
assert.equal(turnos.verFrente(), turnoLola);
assert.equal(turnos.tamanio(), 1);

turnos.encolar(turnoToby);
turnos.encolar(turnoMia);
turnos.encolar(turnoMax);
turnos.encolar(turnoLuna);
assert.equal(turnos.tamanio(), 5);
assert.equal(turnos.verFrente(), turnoLola);

assert.deepEqual(
  [turnos.desencolar(), turnos.desencolar(), turnos.desencolar(), turnos.desencolar(), turnos.desencolar()],
  [turnoLola, turnoToby, turnoMia, turnoMax, turnoLuna],
);
assert.equal(turnos.estaVacia(), true);
assert.equal(turnos.tamanio(), 0);
assert.equal(turnos.frente, null);
assert.equal(turnos.final, null);
assert.equal(turnos.desencolar(), null);

console.log('Cinco turnos salen en orden FIFO; cola vacía mantiene frente/final en null: OK');
