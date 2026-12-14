const catalogo = {
  nombre: 'Patitas',
  servicios: [],
  subcategorias: [
    {
      nombre: 'Consultas',
      servicios: [
        { nombre: 'Consulta general', precio: 60000 },
        { nombre: 'Consulta a domicilio', precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: 'Especializada',
          servicios: [
            { nombre: 'Dermatología', precio: 110000 },
            { nombre: 'Cardiología', precio: 130000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Cirugías',
      servicios: [],
      subcategorias: [
        {
          nombre: 'Esterilización',
          servicios: [
            { nombre: 'Gata', precio: 280000 },
            { nombre: 'Perra', precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: 'Limpieza dental',
          servicios: [{ nombre: 'Con anestesia', precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Vacunas',
      servicios: [
        { nombre: 'Rabia', precio: 45000 },
        { nombre: 'Triple felina', precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;

  for (const subcategoria of categoria.subcategorias) {
    total += contarServicios(subcategoria);
  }

  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  const sangriaCategoria = ' '.repeat(nivel * 2);
  const sangriaServicio = ' '.repeat((nivel + 1) * 2);
  console.log(`${sangriaCategoria}${categoria.nombre}`);

  for (const servicio of categoria.servicios) {
    console.log(`${sangriaServicio}- ${servicio.nombre}: $${servicio.precio.toLocaleString('es-CO')}`);
  }

  for (const subcategoria of categoria.subcategorias) {
    listarCatalogo(subcategoria, nivel + 1);
  }
}

function profundidad(categoria) {
  let profundidadMayorHija = 0;

  for (const subcategoria of categoria.subcategorias) {
    const profundidadHija = profundidad(subcategoria);
    if (profundidadHija > profundidadMayorHija) {
      profundidadMayorHija = profundidadHija;
    }
  }

  return profundidadMayorHija + 1;
}

function buscarServicio(categoria, nombre) {
  return buscarServicioRecursivo(categoria, nombre);
}

function buscarServicioRecursivo(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    const servicioEncontrado = buscarServicioRecursivo(subcategoria, nombre);
    if (servicioEncontrado !== null) {
      return servicioEncontrado;
    }
  }

  return null;
}

function rutaDeServicio(categoria, nombre) {
  function buscarRuta(actual, rutaCategorias) {
    const rutaActual = [...rutaCategorias, actual.nombre];

    for (const servicio of actual.servicios) {
      if (servicio.nombre === nombre) {
        return [...rutaActual, servicio.nombre];
      }
    }

    for (const subcategoria of actual.subcategorias) {
      const rutaEncontrada = buscarRuta(subcategoria, rutaActual);
      if (rutaEncontrada !== null) {
        return rutaEncontrada;
      }
    }

    return null;
  }

  return buscarRuta(categoria, []);
}

function sumarPrecios(categoria) {
  let total = 0;

  for (const servicio of categoria.servicios) {
    total += servicio.precio;
  }

  for (const subcategoria of categoria.subcategorias) {
    total += sumarPrecios(subcategoria);
  }

  return total;
}

function precioPaquete(categoria) {
  const totalAntesDelDescuento = sumarPrecios(categoria);
  return totalAntesDelDescuento * 0.9;
}

function serviciosEnRango(categoria, minimo, maximo) {
  return buscarServiciosEnRango(categoria, minimo, maximo);
}

function buscarServiciosEnRango(categoria, minimo, maximo) {
  const serviciosEncontrados = [];

  for (const servicio of categoria.servicios) {
    if (servicio.precio >= minimo && servicio.precio <= maximo) {
      serviciosEncontrados.push(servicio);
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    serviciosEncontrados.push(...buscarServiciosEnRango(subcategoria, minimo, maximo));
  }

  return serviciosEncontrados;
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
};
