const RegistroClinico = require('./dominio/RegistroClinico');

const atenciones = [
  { mascota: 'Lola', fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
  { mascota: 'Lola', fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 },
  { mascota: 'Lola', fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 },
  { mascota: 'Toby', fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 },
  { mascota: 'Toby', fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 },
  { mascota: 'Toby', fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
  { mascota: 'Mía', fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 },
  { mascota: 'Mía', fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 },
];

const especies = new Map([
  ['Lola', 'gata'],
  ['Toby', 'perro'],
  ['Mía', 'gata'],
]);

function crearRegistroClinico() {
  const registro = new RegistroClinico();

  for (const atencion of atenciones) {
    const { mascota, ...detalle } = atencion;
    registro.registrarAtencion(mascota, detalle);
  }

  return registro;
}

function formatearPesos(valor) {
  return `$${valor.toLocaleString('es-CO')} COP`;
}

function mostrarReporte(registro) {
  console.log('='.repeat(62));
  console.log('        PATITAS | REPORTE DE HISTORIALES CLÍNICOS');
  console.log('='.repeat(62));

  for (const [mascota, historial] of registro.historiales) {
    console.log(`\n${mascota} (${especies.get(mascota)})`);

    let actual = historial.cabeza;
    let total = 0;

    while (actual !== null) {
      const atencion = actual.dato;
      console.log(
        `- ${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatearPesos(atencion.costo)}`,
      );
      total += atencion.costo;
      actual = actual.siguiente;
    }

    console.log(`Número de atenciones: ${historial.tamaño}`);
    console.log(`Costo total: ${formatearPesos(total)}`);

    const ultimaVacunacion = historial.buscar((atencion) =>
      atencion.motivo.toLocaleLowerCase('es-CO').includes('vacunación'),
    );

    if (ultimaVacunacion === null) {
      console.log('Última vacunación: sin registro');
    } else {
      console.log(
        `Última vacunación: ${ultimaVacunacion.dato.fecha} | ${ultimaVacunacion.dato.motivo} | ${ultimaVacunacion.dato.veterinario}`,
      );
    }
  }
}

if (require.main === module) {
  mostrarReporte(crearRegistroClinico());
}

module.exports = { crearRegistroClinico, mostrarReporte };
