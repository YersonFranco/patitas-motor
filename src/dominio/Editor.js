const Pila = require('../estructuras/Pila');

class Editor {
  constructor(registroClinico) {
    this.registroClinico = registroClinico;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    const nodo = this.registroClinico.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({ tipo: 'agregar', mascota, atencion });
    this.pilaRehacer = new Pila();
    return nodo;
  }

  eliminar(mascota, condicion) {
    const historial = this.registroClinico.obtenerHistorial(mascota);
    if (historial === null) {
      return null;
    }

    let anterior = null;
    let actual = historial.cabeza;

    while (actual !== null) {
      const coincide = typeof condicion === 'function'
        ? condicion(actual.dato)
        : actual.dato === condicion;

      if (coincide) {
        break;
      }

      anterior = actual;
      actual = actual.siguiente;
    }

    if (actual === null) {
      return null;
    }

    const nodoEliminado = historial.eliminarNodo(actual);
    if (nodoEliminado === null) {
      return null;
    }

    this.pilaDeshacer.apilar({
      tipo: 'eliminar',
      mascota,
      atencion: nodoEliminado.dato,
      anterior,
    });
    this.pilaRehacer = new Pila();
    return nodoEliminado.dato;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return false;
    }

    const accion = this.pilaDeshacer.desapilar();

    if (accion.tipo === 'agregar') {
      const historial = this.registroClinico.obtenerHistorial(accion.mascota);
      const nodoObjetivo = this._buscarNodoPorReferencia(historial, accion.atencion);
      const nodoEliminado = nodoObjetivo === null ? null : historial.eliminarNodo(nodoObjetivo);
      if (nodoEliminado === null || nodoEliminado === undefined) {
        this.pilaDeshacer.apilar(accion);
        return false;
      }

      this.pilaRehacer.apilar(accion);
      return true;
    }

    this._restaurarEliminacion(accion);
    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return false;
    }

    const accion = this.pilaRehacer.desapilar();

    if (accion.tipo === 'agregar') {
      this.registroClinico.registrarAtencion(accion.mascota, accion.atencion);
      this.pilaDeshacer.apilar(accion);
      return true;
    }

    const historial = this.registroClinico.obtenerHistorial(accion.mascota);
    if (historial === null) {
      this.pilaRehacer.apilar(accion);
      return false;
    }

    const nodoObjetivo = this._buscarNodoPorReferencia(historial, accion.atencion);
    if (nodoObjetivo === null) {
      this.pilaRehacer.apilar(accion);
      return false;
    }

    let anterior = null;
    let actual = historial.cabeza;
    while (actual !== nodoObjetivo) {
      anterior = actual;
      actual = actual.siguiente;
    }

    historial.eliminarNodo(nodoObjetivo);
    this.pilaDeshacer.apilar({
      tipo: 'eliminar',
      mascota: accion.mascota,
      atencion: accion.atencion,
      anterior,
    });
    return true;
  }

  _restaurarEliminacion(accion) {
    const historial = this.registroClinico.obtenerHistorial(accion.mascota);

    if (historial === null) {
      this.registroClinico.registrarAtencion(accion.mascota, accion.atencion);
      return;
    }

    if (accion.anterior === null) {
      historial.agregarAlInicio(accion.atencion);
      return;
    }

    const nodoInsertado = historial.insertarDespues(accion.anterior, accion.atencion);
    if (nodoInsertado === null) {
      historial.agregarAlFinal(accion.atencion);
    }
  }

  _buscarNodoPorReferencia(historial, atencion) {
    if (historial === null) {
      return null;
    }

    let actual = historial.cabeza;
    while (actual !== null && actual.dato !== atencion) {
      actual = actual.siguiente;
    }
    return actual;
  }
}

module.exports = Editor;
