const Nodo = require('./Nodo');

class Pila {
  constructor() {
    this.cima = null;
    this.cantidad = 0;
  }

  apilar(dato) {
    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = this.cima;
    this.cima = nuevoNodo;
    this.cantidad += 1;
    return dato;
  }

  desapilar() {
    if (this.cima === null) {
      return null;
    }

    const nodoEliminado = this.cima;
    this.cima = nodoEliminado.siguiente;
    nodoEliminado.siguiente = null;
    this.cantidad -= 1;
    return nodoEliminado.dato;
  }

  verTope() {
    return this.cima === null ? null : this.cima.dato;
  }

  estaVacia() {
    return this.cima === null;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Pila;
