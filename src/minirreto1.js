const Nodo = require('./estructuras/Nodo');

const n1 = new Nodo({ motivo: 'Vacunación anual', costo: 85000 });
const n2 = new Nodo({ motivo: 'Control de peso', costo: 40000 });
const n3 = new Nodo({ motivo: 'Limpieza dental', costo: 150000 });

// Enlace manual de las tres atenciones, sin arreglos ni índices.
n1.siguiente = n2;
n2.siguiente = n3;
const cabeza = n1;

let actual = cabeza;
let total = 0;

console.log('Historial de Lola antes de perder un enlace:');
while (actual !== null) {
  console.log(`- ${actual.dato.motivo}: $${actual.dato.costo.toLocaleString('es-CO')}`);
  total += actual.dato.costo;
  actual = actual.siguiente;
}

console.log(`Costo total: $${total.toLocaleString('es-CO')}`);

// Se rompe a propósito el enlace entre la primera y la segunda atención.
n1.siguiente = null;

actual = cabeza;
let totalAlcanzable = 0;

while (actual !== null) {
  totalAlcanzable += actual.dato.costo;
  actual = actual.siguiente;
}

console.log('\nDespués de perder el enlace n1 -> n2:');
console.log(`Costo alcanzable desde la cabeza: $${totalAlcanzable.toLocaleString('es-CO')}`);
console.log('Las atenciones de n2 y n3 ya no se alcanzan desde la cabeza.');
