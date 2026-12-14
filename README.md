# Patitas — Motor de historiales clínicos v0.1

Motor de consola para organizar las atenciones de Lola, Toby y Mía. Está implementado en **JavaScript con Node.js** y construye una lista enlazada propia para cada mascota, guardada en un `Map`.

## Requisitos

- Node.js 18 o posterior.
- No requiere dependencias externas.

## Ejecutar el reporte

Desde la raíz del repositorio:

```bash
node src/reporte.js
```

El reporte muestra las atenciones en orden cronológico, la cantidad de registros, el costo total y la última vacunación encontrada con `buscar` (o indica que no hay registro).

## Ver las demostraciones por minirreto

```bash
node src/minirreto1.js
node src/minirreto2.js
node src/minirreto3.js
node src/reporte.js
```

## Estructuras y archivos

- `src/Nodo.js`: nodo con un dato y referencia al siguiente.
- `src/ListaEnlazada.js`: lista simple con `cabeza`, `cola`, `tamaño`, inserciones, búsqueda, inserción después de un nodo y eliminación.
- `src/RegistroClinico.js`: composición que asocia cada mascota con su lista de atenciones mediante un `Map`.
- `src/reporte.js`: datos de ejemplo y reporte integrado.
- `src/minirreto1.js`, `src/minirreto2.js`, `src/minirreto3.js`: demostraciones de los minirretos y casos borde.
- `bitacora.md`: diagramas, trazas, casos borde y análisis de complejidad.

## Resultados esperados

| Mascota | Atenciones | Costo total |
| --- | ---: | ---: |
| Lola (gata) | 3 | $275.000 COP |
| Toby (perro) | 3 | $265.000 COP |
| Mía (gata) | 2 | $280.000 COP |
