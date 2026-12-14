const assert = require('node:assert/strict');
const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const Recepcion = require('../src/dominio/Recepcion');
const Editor = require('../src/dominio/Editor');
const catalogoModulo = require('../src/dominio/catalogo');
const { simularManana } = require('../src/simulacion');

let fallas = 0;

function probar(nombre, comprobacion) {
  try {
    comprobacion();
    console.log(`OK - ${nombre}`);
  } catch (error) {
    fallas += 1;
    console.error(`FALLA - ${nombre}: ${error.message}`);
  }
}

probar('Nodo inicializa la referencia siguiente', () => {
  const nodo = new Nodo('dato');
  assert.equal(nodo.dato, 'dato');
  assert.equal(nodo.siguiente, null);
});

probar('ListaEnlazada cubre lista vacía y operaciones normales', () => {
  const lista = new ListaEnlazada();
  assert.equal(lista.buscar('A'), null);
  assert.equal(lista.eliminar('A'), null);
  assert.equal(lista.tamanioRecursivo(), 0);
  assert.equal(lista.costoTotalRecursivo(), 0);
  const a = lista.agregarAlFinal({ nombre: 'A', costo: 10 });
  lista.agregarAlFinal({ nombre: 'B', costo: 20 });
  const nodoInsertado = lista.insertarDespues(a, { nombre: 'Intermedia', costo: 5 });
  assert.equal(lista.tamaño, 3);
  assert.equal(lista.buscar((dato) => dato.nombre === 'B').dato.costo, 20);
  assert.equal(lista.buscarRecursivo((dato) => dato.nombre === 'A'), a);
  assert.equal(lista.buscarRecursivo((dato) => dato.nombre === 'no existe'), null);
  assert.equal(nodoInsertado.dato.nombre, 'Intermedia');
  assert.equal(lista.tamanioRecursivo(), 3);
  assert.equal(lista.costoTotalRecursivo(), 35);
  const salidaOriginal = console.log;
  const impresiones = [];
  console.log = (dato) => impresiones.push(dato);
  try {
    lista.imprimirAlReves();
  } finally {
    console.log = salidaOriginal;
  }
  assert.deepEqual(impresiones.map(({ nombre }) => nombre), ['B', 'Intermedia', 'A']);
  assert.equal(lista.eliminarNodo(nodoInsertado).dato.nombre, 'Intermedia');
  assert.equal(lista.eliminar((dato) => dato.nombre === 'B').dato.costo, 20);
  assert.equal(lista.tamaño, 1);
  assert.equal(lista.eliminar('no existe'), null);
});

probar('Cola cubre vacío y FIFO', () => {
  const cola = new Cola();
  assert.equal(cola.desencolar(), null);
  const turnoA = { mascota: 'A' };
  const turnoB = { mascota: 'B' };
  cola.encolar(turnoA);
  cola.encolar(turnoB);
  assert.equal(cola.verFrente(), turnoA);
  assert.equal(cola.tamanio(), 2);
  assert.equal(cola.desencolar(), turnoA);
  assert.equal(cola.desencolar(), turnoB);
  assert.equal(cola.estaVacia(), true);
  assert.equal(cola.frente, null);
  assert.equal(cola.final, null);
});

probar('Pila cubre vacía y LIFO', () => {
  const pila = new Pila();
  assert.equal(pila.desapilar(), null);
  pila.apilar('primero');
  pila.apilar('segundo');
  assert.equal(pila.verTope(), 'segundo');
  assert.equal(pila.desapilar(), 'segundo');
  assert.equal(pila.desapilar(), 'primero');
  assert.equal(pila.estaVacia(), true);
});

probar('RegistroClinico crea y recupera historiales', () => {
  const registro = new RegistroClinico();
  assert.equal(registro.obtenerHistorial('Lola'), null);
  registro.registrarAtencion('Lola', { motivo: 'Control' });
  assert.equal(registro.obtenerHistorial('Lola').tamaño, 1);
  assert.equal(registro.obtenerHistorial('Toby'), null);
});

probar('Recepcion prioriza urgencias, mantiene FIFO y acepta sala vacía', () => {
  const recepcion = new Recepcion();
  assert.equal(recepcion.llamarSiguiente(), null);
  const general = { mascota: 'Max', tipo: 'general' };
  const urgente1 = { mascota: 'Luna', tipo: 'urgencia' };
  const urgente2 = { mascota: 'Kira', tipo: 'urgencia' };
  recepcion.registrarLlegada(general);
  recepcion.registrarLlegada(urgente1);
  recepcion.registrarLlegada(urgente2);
  assert.equal(recepcion.llamarSiguiente(), urgente1);
  assert.equal(recepcion.llamarSiguiente(), urgente2);
  assert.equal(recepcion.llamarSiguiente(), general);
  assert.equal(recepcion.llamarSiguiente(), null);
});

probar('Editor deshace, rehace y borra rehacer ante una nueva acción', () => {
  const registro = new RegistroClinico();
  const editor = new Editor(registro);
  const atencionA = { motivo: 'A' };
  const atencionB = { motivo: 'B' };
  assert.equal(editor.deshacer(), false);
  assert.equal(editor.rehacer(), false);
  editor.agregar('Lola', atencionA);
  assert.equal(editor.deshacer(), true);
  assert.equal(registro.obtenerHistorial('Lola').tamaño, 0);
  assert.equal(editor.rehacer(), true);
  assert.equal(registro.obtenerHistorial('Lola').tamaño, 1);
  assert.equal(editor.deshacer(), true);
  editor.agregar('Lola', atencionB);
  assert.equal(editor.rehacer(), false);
  assert.equal(registro.obtenerHistorial('Lola').cabeza.dato, atencionB);
});

probar('Catálogo recursivo cubre vacío y resultados del negocio', () => {
  const vacio = { nombre: 'Vacío', servicios: [], subcategorias: [] };
  assert.equal(catalogoModulo.contarServicios(vacio), 0);
  assert.equal(catalogoModulo.profundidad(vacio), 1);
  assert.equal(catalogoModulo.buscarServicio(vacio, 'Nada'), null);
  assert.equal(catalogoModulo.precioPaquete(vacio), 0);
  assert.deepEqual(catalogoModulo.serviciosEnRango(vacio, 1, 10), []);
  assert.equal(catalogoModulo.contarServicios(catalogoModulo.catalogo), 9);
  assert.equal(catalogoModulo.profundidad(catalogoModulo.catalogo), 3);
  assert.deepEqual(catalogoModulo.rutaDeServicio(catalogoModulo.catalogo, 'Gata'), [
    'Patitas', 'Cirugías', 'Esterilización', 'Gata',
  ]);
  const cirugias = catalogoModulo.catalogo.subcategorias.find((categoria) => categoria.nombre === 'Cirugías');
  assert.equal(catalogoModulo.precioPaquete(cirugias), 702000);
  assert.equal(catalogoModulo.serviciosEnRango(catalogoModulo.catalogo, 80000, 150000).length, 5);
});

probar('Simulación integra siete historiales y corrige el registro equivocado', () => {
  const resultado = simularManana();
  assert.equal(resultado.resultados.length, 7);
  assert.equal(resultado.registroClinico.historiales.size, 7);
  assert.equal(resultado.correcciones.length, 1);
  assert.equal(resultado.llamadaSalaVacia, null);
  assert.equal(resultado.promedios.urgencia, 25 / 3);
  assert.equal(resultado.promedios.general, 58.75);
  assert.equal(resultado.registroClinico.obtenerHistorial('Luna').tamaño, 1);
  assert.equal(resultado.registroClinico.obtenerHistorial('Kira').cabeza.dato.motivo, 'Herida en pata');
});

if (fallas > 0) {
  console.error(`Pruebas fallidas: ${fallas}`);
  process.exitCode = 1;
} else {
  console.log('Todas las pruebas finalizaron con OK.');
}
