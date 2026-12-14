# Patitas — Motor de recepción e historiales v0.2

Motor de consola para gestionar la recepción de una clínica veterinaria y los historiales de sus pacientes. Está implementado en **JavaScript con Node.js** y construye sus propias listas enlazadas, colas y pilas.

## Requisitos

- Node.js 18 o posterior.
- No requiere dependencias externas.

## Ejecutar la simulación integrada

Desde la raíz del repositorio:

```bash
node src/simulacion.js
```

La simulación procesa la mañana del sábado con urgencias prioritarias, calcula tiempos de espera, registra las siete atenciones en los historiales y demuestra cómo corregir un registro equivocado con deshacer. Al final intenta llamar un turno con la sala vacía para mostrar el manejo seguro del caso.

## Ejecutar reportes y comprobaciones por minirreto

```bash
node src/minirreto1.js
node src/minirreto2.js
node src/minirreto3.js
node src/reporte.js
node pruebas/cola.js
node src/medirColas.js
node pruebas/recepcion.js
node pruebas/editor.js
```

## Estructuras y archivos

- `src/Nodo.js`: nodo con un dato y referencia al siguiente.
- `src/ListaEnlazada.js`: lista simple con `cabeza`, `cola`, `tamaño`, inserciones, búsqueda, inserción después de un nodo y eliminación.
- `src/RegistroClinico.js`: composición que asocia cada mascota con su lista de atenciones mediante un `Map`.
- `src/Cola.js`: cola FIFO enlazada para turnos.
- `src/Recepcion.js`: dos colas con prioridad para urgencias y consultas generales.
- `src/Pila.js`: pila LIFO enlazada.
- `src/Editor.js`: acciones reversibles para deshacer y rehacer cambios en los historiales.
- `src/reporte.js`: reporte de los historiales clínicos del Día 1.
- `src/simulacion.js`: simulación integrada de la recepción y reporte de atención.
- `src/minirreto1.js`, `src/minirreto2.js`, `src/minirreto3.js`: demostraciones de los minirretos y casos borde.
- `pruebas/`: comprobaciones de FIFO, prioridades, simulación y deshacer/rehacer.
- `bitacora.md`: diagramas, trazas, casos borde y análisis de complejidad.

## Resultados del reporte clínico del Día 1

| Mascota | Atenciones | Costo total |
| --- | ---: | ---: |
| Lola (gata) | 3 | $275.000 COP |
| Toby (perro) | 3 | $265.000 COP |
| Mía (gata) | 2 | $280.000 COP |
