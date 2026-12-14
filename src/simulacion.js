const Recepcion = require('./Recepcion');

const minutosDeAtencion = 20;
const llegadas = [
  { mascota: 'Toby', tutor: 'Camila', tipo: 'general', horaLlegada: '08:00', motivo: 'Control de vacunas' },
  { mascota: 'Max', tutor: 'Andrés', tipo: 'general', horaLlegada: '08:05', motivo: 'Revisión de piel' },
  { mascota: 'Luna', tutor: 'Valentina', tipo: 'urgencia', horaLlegada: '08:10', motivo: 'Intoxicación' },
  { mascota: 'Simón', tutor: 'Daniela', tipo: 'general', horaLlegada: '08:20', motivo: 'Corte de uñas' },
  { mascota: 'Kira', tutor: 'Santiago', tipo: 'urgencia', horaLlegada: '08:25', motivo: 'Herida en pata' },
  { mascota: 'Nala', tutor: 'Juliana', tipo: 'general', horaLlegada: '08:40', motivo: 'Desparasitación' },
  { mascota: 'Rocky', tutor: 'Mateo', tipo: 'urgencia', horaLlegada: '09:00', motivo: 'Dificultad para respirar' },
];

function convertirHoraAMinutos(hora) {
  const [horas, minutos] = hora.split(':').map(Number);
  return horas * 60 + minutos;
}

function convertirMinutosAHora(minutosTotales) {
  const horas = Math.floor(minutosTotales / 60);
  const minutos = minutosTotales % 60;
  return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}`;
}

function simularManana() {
  const recepcion = new Recepcion();
  const resultados = [];
  const espera = {
    urgencia: { total: 0, cantidad: 0 },
    general: { total: 0, cantidad: 0 },
  };
  let indiceLlegada = 0;
  let reloj = convertirHoraAMinutos(llegadas[0].horaLlegada);

  while (indiceLlegada < llegadas.length || !recepcion.estaVacia()) {
    while (
      indiceLlegada < llegadas.length
      && convertirHoraAMinutos(llegadas[indiceLlegada].horaLlegada) <= reloj
    ) {
      recepcion.registrarLlegada(llegadas[indiceLlegada]);
      indiceLlegada += 1;
    }

    if (recepcion.estaVacia()) {
      reloj = convertirHoraAMinutos(llegadas[indiceLlegada].horaLlegada);
      continue;
    }

    const turno = recepcion.llamarSiguiente();
    const minutosLlegada = convertirHoraAMinutos(turno.horaLlegada);
    const minutosEspera = reloj - minutosLlegada;

    resultados.push({
      ...turno,
      horaAtencion: convertirMinutosAHora(reloj),
      minutosEspera,
    });
    espera[turno.tipo].total += minutosEspera;
    espera[turno.tipo].cantidad += 1;
    reloj += minutosDeAtencion;
  }

  const promedios = {
    urgencia: espera.urgencia.total / espera.urgencia.cantidad,
    general: espera.general.total / espera.general.cantidad,
  };

  return { resultados, promedios };
}

function mostrarReporte({ resultados, promedios }) {
  console.log('PATITAS | SIMULACIÓN DE LA MAÑANA');
  console.log('Duración de cada atención: 20 minutos\n');
  console.table(resultados.map(({ mascota, tipo, horaLlegada, horaAtencion, minutosEspera }) => ({
    mascota,
    tipo,
    horaLlegada,
    horaAtencion,
    minutosEspera,
  })));
  console.log(`Espera promedio de urgencias: ${promedios.urgencia.toFixed(2)} minutos`);
  console.log(`Espera promedio de generales: ${promedios.general.toFixed(2)} minutos`);
}

if (require.main === module) {
  mostrarReporte(simularManana());
}

module.exports = { simularManana, convertirHoraAMinutos, convertirMinutosAHora };
