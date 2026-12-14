const Cola = require('../estructuras/Cola');

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrarLlegada(turno) {
    if (turno.tipo === 'urgencia') {
      return this.urgencias.encolar(turno);
    }

    if (turno.tipo === 'general') {
      return this.generales.encolar(turno);
    }

    throw new TypeError(`Tipo de turno no válido: ${turno.tipo}`);
  }

  llamarSiguiente() {
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar();
    }

    return this.generales.desencolar();
  }

  estaVacia() {
    return this.urgencias.estaVacia() && this.generales.estaVacia();
  }

  tamanio() {
    return this.urgencias.tamanio() + this.generales.tamanio();
  }
}

module.exports = Recepcion;
