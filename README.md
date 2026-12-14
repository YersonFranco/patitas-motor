# Patitas — Motor de clínica veterinaria v1.0

Motor de consola para gestionar historiales clínicos, turnos de recepción y un catálogo jerárquico de servicios. Está desarrollado en JavaScript con Node.js y sus estructuras principales se construyen desde cero con nodos enlazados.

## Requisitos

- Node.js 18 o posterior.
- No requiere paquetes externos.

## Demostración completa

Desde la raíz del repositorio, ejecuta:

```bash
node demo.js
```

La demostración muestra cinco secciones: catálogo jerárquico, simulación de la mañana, corrección con deshacer/rehacer, historiales finales y búsqueda de un servicio con ruta y precio de paquete.

Para ejecutar todas las comprobaciones:

```bash
node pruebas/todo.js
```

Cada caso imprime `OK` o `FALLA`; el proceso termina con código distinto de cero si alguna comprobación falla.

También puedes ejecutar por separado la simulación y el reporte clínico:

```bash
node src/simulacion.js
node src/reporte.js
```

## Organización

```text
src/
  estructuras/
    Nodo.js
    ListaEnlazada.js
    Cola.js
    Pila.js
  dominio/
    RegistroClinico.js
    Recepcion.js
    Editor.js
    catalogo.js
  minirreto1.js
  minirreto2.js
  minirreto3.js
  reporte.js
  simulacion.js
  medirColas.js
pruebas/
  cola.js
  recepcion.js
  editor.js
  catalogo.js
  listaRecursiva.js
  todo.js
demo.js
bitacora.md
```

## Estructuras y complejidades

`n` es el número de nodos o turnos; `h` es la profundidad del catálogo. Las operaciones de `Map` se consideran O(1) en promedio.

| Estructura o módulo | Operaciones | Complejidad |
| --- | --- | --- |
| `Nodo` | Leer/escribir `dato` y `siguiente` | O(1) |
| `ListaEnlazada` | Agregar al inicio/final; leer `tamaño` | O(1) |
| `ListaEnlazada` | Buscar, insertar después de un nodo, eliminar por criterio o por referencia | O(n), incluye localizar o validar el nodo |
| `ListaEnlazada` | `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo`, `imprimirAlReves` | O(n) tiempo y O(n) memoria de pila; pueden desbordarse en historiales largos |
| `Cola` | Encolar, desencolar, ver frente, consultar tamaño | O(1) |
| `Pila` | Apilar, desapilar, ver tope, consultar tamaño | O(1) |
| `RegistroClinico` / `Map` | Obtener o crear historial de una mascota | O(1) promedio |
| `Recepcion` | Registrar llegada y llamar siguiente con prioridad FIFO | O(1) |
| `Editor` | Agregar una atención | O(1) promedio |
| `Editor` | Eliminar, deshacer y rehacer | O(n), buscan o restauran el nodo del historial |
| Catálogo: contar, listar, profundidad y buscar | Recorrido recursivo de categorías y servicios | O(n) tiempo; O(h) pila |
| Catálogo: ruta | Búsqueda recursiva con ruta de categorías | O(n) tiempo; O(h) pila y ruta |
| Catálogo: paquete y rango | Recorrido recursivo de servicios | O(n) tiempo; O(h) pila, más el arreglo de resultados del rango |

Las versiones recursivas de la lista se incluyen para comparar técnicas. Para historiales de tamaño variable se recomienda el recorrido iterativo, que usa O(1) memoria auxiliar y evita el límite de la pila de llamadas.

## Módulos principales

- `src/estructuras/`: implementaciones propias de nodo, lista enlazada, cola y pila.
- `src/dominio/`: registro clínico, recepción prioritaria, editor reversible y catálogo recursivo.
- `src/simulacion.js`: agenda de siete mascotas, tiempos de espera y actualización de historiales.
- `src/reporte.js`: historiales de Lola, Toby y Mía con conteo, costos y vacunaciones.
- `src/medirColas.js`: medición de cola enlazada frente a arreglo con `push`/`shift` para 100.000 turnos.
- `bitacora.md`: diagramas, trazas, casos borde, complejidades y resumen de los doce minirretos.
