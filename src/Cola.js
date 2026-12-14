const Nodo = require('./Nodo');

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.cantidad = 0;
  }

  encolar(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.final === null) {
      this.frente = nuevoNodo;
      this.final = nuevoNodo;
    } else {
      this.final.siguiente = nuevoNodo;
      this.final = nuevoNodo;
    }

    this.cantidad += 1;
    return nuevoNodo;
  }

  desencolar() {
    if (this.frente === null) {
      return null;
    }

    const nodoEliminado = this.frente;
    this.frente = nodoEliminado.siguiente;
    nodoEliminado.siguiente = null;
    this.cantidad -= 1;

    if (this.frente === null) {
      this.final = null;
    }

    return nodoEliminado.dato;
  }

  verFrente() {
    return this.frente === null ? null : this.frente.dato;
  }

  estaVacia() {
    return this.frente === null;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Cola;
