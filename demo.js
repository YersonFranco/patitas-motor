const {
  catalogo,
  listarCatalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require('./src/dominio/catalogo');
const {
  simularManana,
  mostrarReporteAtencion,
  mostrarCorrecciones,
  mostrarHistoriales,
  mostrarValidacionSalaVacia,
} = require('./src/simulacion');

console.log('1. CATÁLOGO DE SERVICIOS');
listarCatalogo(catalogo);
console.log(`Servicios: ${contarServicios(catalogo)} | Profundidad: ${profundidad(catalogo)}`);

const manana = simularManana();
console.log('\n2. SIMULACIÓN DE LA MAÑANA CON URGENCIAS');
mostrarReporteAtencion(manana);
mostrarValidacionSalaVacia(manana.llamadaSalaVacia);

console.log('\n3. CORRECCIÓN CON DESHACER Y REHACER');
mostrarCorrecciones(manana.correcciones);
const deshecha = manana.editor.deshacer();
const rehecha = manana.editor.rehacer();
console.log(
  deshecha && rehecha
    ? 'La última atención se deshizo y rehizo; el historial final vuelve a quedar completo.'
    : 'No se pudo completar la comprobación de deshacer/rehacer.',
);

console.log('\n4. HISTORIALES FINALES');
mostrarHistoriales(manana.registroClinico);

console.log('\n5. BÚSQUEDA, RUTA Y PRECIO DE PAQUETE');
const servicio = buscarServicio(catalogo, 'Gata');
const ruta = rutaDeServicio(catalogo, 'Gata');
const cirugias = catalogo.subcategorias.find((categoria) => categoria.nombre === 'Cirugías');
console.log(`Servicio encontrado: ${servicio.nombre} — $${servicio.precio.toLocaleString('es-CO')}`);
console.log(`Ruta: ${ruta.join(' > ')}`);
console.log(`Paquete Cirugías con 10 % de descuento: $${precioPaquete(cirugias).toLocaleString('es-CO')}`);
