const Nodo = require('./Nodo');

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamaño = 0;
  }

  agregarAlFinal(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.cabeza === null) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
      this.cola = nuevoNodo;
    }

    this.tamaño += 1;
    return nuevoNodo;
  }

  agregarAlInicio(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.cabeza === null) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      nuevoNodo.siguiente = this.cabeza;
      this.cabeza = nuevoNodo;
    }

    this.tamaño += 1;
    return nuevoNodo;
  }

  buscar(criterio) {
    let actual = this.cabeza;

    while (actual !== null) {
      const coincide = typeof criterio === 'function'
        ? criterio(actual.dato)
        : actual.dato === criterio;

      if (coincide) {
        return actual;
      }

      actual = actual.siguiente;
    }

    return null;
  }

  insertarDespues(nodoObjetivo, dato) {
    let actual = this.cabeza;

    while (actual !== null && actual !== nodoObjetivo) {
      actual = actual.siguiente;
    }

    if (actual === null) {
      return null;
    }

    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = actual.siguiente;
    actual.siguiente = nuevoNodo;

    if (this.cola === actual) {
      this.cola = nuevoNodo;
    }

    this.tamaño += 1;
    return nuevoNodo;
  }

  eliminar(criterio) {
    let actual = this.cabeza;

    while (actual !== null) {
      const coincide = typeof criterio === 'function'
        ? criterio(actual.dato)
        : actual.dato === criterio;

      if (coincide) {
        return this.eliminarNodo(actual);
      }

      actual = actual.siguiente;
    }

    return null;
  }

  eliminarNodo(nodoObjetivo) {
    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null && actual !== nodoObjetivo) {
      anterior = actual;
      actual = actual.siguiente;
    }

    if (actual === null) {
      return null;
    }

    if (anterior === null) {
      this.cabeza = actual.siguiente;
    } else {
      anterior.siguiente = actual.siguiente;
    }

    if (this.cola === actual) {
      this.cola = anterior;
    }

    this.tamaño -= 1;
    actual.siguiente = null;

    if (this.tamaño === 0) {
      this.cabeza = null;
      this.cola = null;
    }

    return actual;
  }

  tamanioRecursivo() {
    function contar(nodo) {
      if (nodo === null) {
        return 0;
      }

      return 1 + contar(nodo.siguiente);
    }

    return contar(this.cabeza);
  }

  costoTotalRecursivo() {
    function sumar(nodo) {
      if (nodo === null) {
        return 0;
      }

      const costo = typeof nodo.dato?.costo === 'number' ? nodo.dato.costo : 0;
      return costo + sumar(nodo.siguiente);
    }

    return sumar(this.cabeza);
  }

  buscarRecursivo(condicion) {
    function buscar(nodo) {
      if (nodo === null) {
        return null;
      }

      const coincide = typeof condicion === 'function'
        ? condicion(nodo.dato)
        : nodo.dato === condicion;

      return coincide ? nodo : buscar(nodo.siguiente);
    }

    return buscar(this.cabeza);
  }

  imprimirAlReves() {
    function imprimir(nodo) {
      if (nodo === null) {
        return;
      }

      imprimir(nodo.siguiente);
      console.log(nodo.dato);
    }

    imprimir(this.cabeza);
  }
}

module.exports = ListaEnlazada;
