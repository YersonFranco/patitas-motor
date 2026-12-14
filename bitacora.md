# Bitácora — Patitas v0.1

## MiniReto 1 — Nodo y cadena manual

### Diagrama antes de programar

Cada nodo contiene una atención en `dato` y una referencia `siguiente`. La cabeza apunta al primer nodo; el último termina en `null`.

```text
cabeza
  |
  v
[n1: Vacunación anual, $85.000] -> [n2: Control de peso, $40.000] -> [n3: Limpieza dental, $150.000] -> null
```

### Recorrido y resultado

Se crean los tres nodos por separado, se enlazan asignando sus referencias y se recorre la cadena con `while (actual !== null)`. En cada paso se suma el costo y se avanza con `actual = actual.siguiente`. El recorrido no usa arreglos ni índices.

```text
$85.000 + $40.000 + $150.000 = $275.000
```

### Enlace perdido a propósito

Después de calcular el total, el programa asigna `n1.siguiente = null`. La cabeza sigue apuntando a `n1`, pero ya no hay una referencia desde `n1` hacia `n2` ni `n3`.

```text
cabeza
  |
  v
[n1: Vacunación anual, $85.000] -> null

[n2: Control de peso, $40.000] -> [n3: Limpieza dental, $150.000] -> null
```

Al recorrer desde la cabeza después de romper el enlace, solo se alcanza `n1` y el total alcanzable es `$85.000`. Las otras atenciones no se borraron, pero quedaron fuera de la cadena que empieza en `cabeza`; para este historial ya no se pueden encontrar recorriendo desde ahí.

### Archivos del minirreto

- `src/Nodo.js`: clase `Nodo`, con `dato` y `siguiente` inicializado en `null`.
- `src/minirreto1.js`: construcción manual, recorrido, total y demostración del enlace perdido.

## MiniReto 2 — Lista enlazada con cabeza y cola

### Diseño antes de programar

`ListaEnlazada` conserva referencias a la cabeza y a la cola, además del tamaño. Para insertar al final se enlaza el nodo nuevo desde la cola actual y se actualiza la cola. Para insertar al inicio se apunta el nodo nuevo a la cabeza actual y luego se actualiza la cabeza. Si la lista está vacía, ambos extremos apuntan al nuevo nodo.

```text
Lista vacía:
cabeza -> null
cola   -> null
tamaño = 0

Después de agregar el primer nodo:
cabeza ─┐
        v
       [n1] -> null
        ^
cola ───┘
tamaño = 1

Después de agregar al inicio y al final:
cabeza -> [n0] -> [n1] -> [n2] -> null
                                  ^
                                  cola
tamaño = 3
```

### Complejidad

| Operación | Complejidad | Motivo |
| --- | --- | --- |
| `agregarAlInicio` | O(1) | Cambia las referencias del nuevo nodo y la cabeza; no recorre la lista. |
| `agregarAlFinal` | O(1) | Usa la referencia guardada en la cola; no recorre la lista. |

En ambos métodos se actualiza `tamaño` una vez. Cuando se agrega el primer elemento, `cabeza` y `cola` quedan apuntando al mismo nodo. El último nodo siempre conserva `siguiente === null`.

### Comprobaciones de inserción

`src/minirreto2.js` comprueba la lista vacía, la inserción del primer elemento, agregar al final y agregar al inicio. Después de cada cambio valida cabeza, cola, tamaño y enlaces; también recorre la lista resultante para mostrar su orden.

## MiniReto 3 — Búsqueda, inserción y eliminación

### Decisiones de diseño

- `buscar(criterio)` devuelve el primer nodo cuyo dato sea igual al valor recibido. También acepta una función que evalúa el dato, útil para buscar atenciones por motivo.
- `insertarDespues(nodoObjetivo, dato)` primero confirma que el nodo pertenezca a esta lista. Si no pertenece, devuelve `null` sin cambiar la estructura. Si se inserta después de la cola, actualiza la cola.
- `eliminar(criterio)` quita la primera coincidencia, devuelve el nodo eliminado y desconecta su referencia `siguiente`. Si elimina cabeza o cola, actualiza esos extremos; si elimina el único nodo, ambos quedan en `null`.

### Diagramas de eliminación

**Eliminar el único nodo:**

```text
Antes:  cabeza, cola -> [A] -> null       tamaño = 1
Después: cabeza -> null; cola -> null     tamaño = 0
```

**Eliminar la cabeza:**

```text
Antes:  cabeza -> [A] -> [B] -> [C] -> null; cola = C
Después: cabeza -------> [B] -> [C] -> null; cola = C
```

**Eliminar un nodo intermedio:**

```text
Antes:  [A] -> [B] -> [C]
Después: [A] ------> [C]
```

**Eliminar la cola:**

```text
Antes:  cabeza -> [A] -> [B] -> [C] -> null; cola = C
Después: cabeza -> [A] -> [B] -> null;       cola = B
```

### Complejidad

| Operación | Tiempo | Memoria adicional | Motivo |
| --- | --- | --- | --- |
| `buscar` | O(n) | O(1) | En el peor caso recorre todos los nodos. |
| `insertarDespues` | O(n) | O(1) | Verifica que el nodo objetivo pertenezca a la lista; el cambio de enlaces es O(1). |
| `eliminar` | O(n) | O(1) | Puede recorrer toda la lista para encontrar la primera coincidencia; el cambio de enlaces es O(1). |

`src/minirreto3.js` comprueba lista vacía, nodo único, cabeza, nodo intermedio, cola, criterio inexistente y nodo objetivo ajeno. Después de cada operación valida cabeza, cola, tamaño y que la cola termine en `null`.

## MiniReto 4 — Registro clínico y reporte v0.1

### Registro por mascota

`RegistroClinico` usa un `Map` con el nombre de cada mascota como clave y su `ListaEnlazada` como valor. `registrarAtencion` crea la lista cuando la mascota aparece por primera vez y añade cada atención al final, conservando el orden cronológico de la tabla.

```text
RegistroClinico (Map)
  Lola -> cabeza -> [02/02 Vacunación] -> [15/03 Control] -> [20/05 Limpieza] -> null
  Toby -> cabeza -> [10/01 Consulta] -> [12/01 Radiografía] -> [05/04 Vacunación] -> null
  Mía  -> cabeza -> [18/02 Esterilización] -> [25/02 Control posquirúrgico] -> null
```

### Resultado del reporte

`node src/reporte.js` recorre cada lista con `while`, cuenta las atenciones usando el tamaño de la lista y suma los costos. Para localizar la vacunación usa `buscar` con una función que revisa el motivo; no accede al historial por índices.

| Mascota | Atenciones | Costo total | Última vacunación |
| --- | ---: | ---: | --- |
| Lola (gata) | 3 | $275.000 | 02/02 — Vacunación anual, Dra. Ríos |
| Toby (perro) | 3 | $265.000 | 05/04 — Vacunación anual, Dra. Ríos |
| Mía (gata) | 2 | $280.000 | Sin registro |

La atención posquirúrgica de Mía cuesta $0 y se conserva en el historial y en el conteo de atenciones.

### Comparación: lista enlazada y arreglo

| Operación | Arreglo de JavaScript | Lista enlazada simple |
| --- | --- | --- |
| Agregar al final | O(1) amortizado con `push` | O(1) con referencia a `cola` |
| Agregar al inicio | O(n), desplaza los elementos | O(1), actualiza `cabeza` |
| Acceder a la atención número `k` | O(1) por índice | O(k), recorre desde `cabeza`; peor caso O(n) |
| Buscar una atención | O(n) en el peor caso | O(n) en el peor caso |
| Eliminar la primera atención | O(n), `shift` desplaza los elementos | O(1), mueve `cabeza`; si era la única, actualiza también `cola` |

El arreglo facilita el acceso por índice. La lista usada aquí favorece las inserciones al inicio y al final y eliminar la primera atención, mientras mantiene búsqueda y acceso por posición secuenciales.

### Archivos de la versión v0.1

- `src/RegistroClinico.js`: índice de historiales por mascota y registro de atenciones.
- `src/reporte.js`: datos de la clínica y reporte de historiales, totales y vacunaciones.
- `README.md`: descripción del proyecto e instrucciones para ejecutar las demostraciones en JavaScript con Node.js.

## MiniReto 5 — Cola FIFO para turnos

### Diagrama de la cola

Después de encolar a Lola, Toby y Mía y desencolar una vez, Lola sale; el frente queda en Toby y el final sigue en Mía.

```text
Antes de desencolar:
frente -> [Lola] -> [Toby] -> [Mía] -> null
                                  ^
                                  final

Después de desencolar:
frente -> [Toby] -> [Mía] -> null
                      ^
                      final
```

`src/Cola.js` reutiliza `Nodo`. `encolar` enlaza el nodo desde `final`, y `desencolar` avanza `frente`. Ninguna de las dos operaciones recorre la cola. Cuando se elimina el último turno, ambos extremos se restablecen a `null`. `pruebas/cola.js` verifica los cinco turnos FIFO, el frente y el caso vacío.

### Complejidades y medición

| Operación | Cola enlazada | Arreglo con `push`/`shift` |
| --- | --- | --- |
| Encolar al final | O(1), conserva `final` | O(1) amortizado con `push` |
| Desencolar al frente | O(1), avanza `frente` | O(n), `shift` mueve los elementos restantes |
| Ver el frente | O(1) | O(1), índice `0` |
| Consultar tamaño | O(1), contador | O(1), `length` |

`src/medirColas.js` cronometra la creación y el retiro de 100.000 turnos en ambas estructuras con `console.time`. En una ejecución con Node.js, la cola enlazada tardó **49,268 ms** y el arreglo con `push`/`shift` tardó **6,306 s**. Es una medición puntual que puede variar por equipo y carga. La cola enlazada usa memoria adicional O(n) para los nodos; el arreglo usa O(n) para sus elementos y puede mover hasta O(n) elementos por cada `shift`.

## MiniReto 6 — Recepción con prioridad de urgencias

### Cálculo manual antes de programar

Un consultorio atiende durante 20 minutos. Solo entran a la recepción los turnos que ya llegaron; entre urgencias y entre generales se conserva el orden de llegada. Cuando el consultorio queda libre, se elige primero de la cola de urgencias.

| Inicio | Mascota atendida | Tipo | Llegada | Espera |
| --- | --- | --- | --- | ---: |
| 08:00 | Toby | General | 08:00 | 0 min |
| 08:20 | Luna | Urgencia | 08:10 | 10 min |
| 08:40 | Kira | Urgencia | 08:25 | 15 min |
| 09:00 | Rocky | Urgencia | 09:00 | 0 min |
| 09:20 | Max | General | 08:05 | 75 min |
| 09:40 | Simón | General | 08:20 | 80 min |
| 10:00 | Nala | General | 08:40 | 80 min |

Al quedar libre el consultorio a las 08:20, esperan Max, Luna y Simón; se atiende Luna porque la urgencia tiene prioridad. A las 08:40 ya llegaron Kira y Nala, así que se atiende Kira. A las 09:00 llega Rocky y pasa antes que las consultas generales que esperan. Los promedios manuales son **8,33 minutos** para urgencias (25 / 3) y **58,75 minutos** para generales (235 / 4).

`Recepcion` mantiene dos colas independientes y llama desde urgencias mientras haya elementos en esa cola; luego atiende generales. `src/simulacion.js` registra llegadas conforme avanza el reloj, mueve el reloj en intervalos de 20 minutos y calcula el inicio y la espera. El programa y la traza manual deben coincidir.

| Operación | Complejidad | Motivo |
| --- | --- | --- |
| Registrar llegada | O(1) | Encola en la lista correspondiente. |
| Llamar siguiente | O(1) | Consulta la cola prioritaria y desencola un nodo. |
| Simular n turnos ya ordenados por llegada | O(n) | Cada turno se registra y se atiende una vez. |

## MiniReto 7 — Pila y editor con deshacer/rehacer

`Pila` reutiliza `Nodo` y guarda una referencia a la cima. `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio` operan sobre esa referencia y el contador, por lo que cada una tarda O(1). Se eligen nodos para practicar y reutilizar la estructura enlazada ya construida.

`Editor` envuelve `RegistroClinico`. Cada acción exitosa guarda en la pila de deshacer su tipo, mascota, atención y, para una eliminación, el nodo anterior. Deshacer una inserción quita esa atención; deshacer una eliminación la restaura en su posición original. La acción reversible pasa a la pila de rehacer. Una inserción o eliminación nueva vacía la pila de rehacer.

### Traza manual requerida

La pila se escribe con el tope a la izquierda. Se inicia con un historial vacío.

| Paso | Acción | Historial de Lola | Pila deshacer (tope primero) | Pila rehacer (tope primero) |
| ---: | --- | --- | --- | --- |
| 1 | Agregar A | A | Agregar A | — |
| 2 | Agregar B | A, B | Agregar B; Agregar A | — |
| 3 | Eliminar A | B | Eliminar A; Agregar B; Agregar A | — |
| 4 | Deshacer | A, B | Agregar B; Agregar A | Eliminar A |
| 5 | Deshacer | A | Agregar A | Agregar B; Eliminar A |
| 6 | Rehacer | A, B | Agregar B; Agregar A | Eliminar A |
| 7 | Agregar C | A, B, C | Agregar C; Agregar B; Agregar A | — |
| 8 | Rehacer | A, B, C | Agregar C; Agregar B; Agregar A | — |

En el paso 7 la nueva acción vacía rehacer; por eso el paso 8 no cambia el historial. `pruebas/editor.js` ejecuta la secuencia y comprueba además deshacer/rehacer con pilas vacías y restauración de una atención eliminada en medio del historial. `ListaEnlazada.eliminarNodo` desconecta por identidad el nodo exacto, incluso si dos acciones contienen datos equivalentes.

## MiniReto 8 — Integración y lanzamiento v0.2

`node src/simulacion.js` integra `Recepcion`, `Cola`, `Editor`, `Pila`, `RegistroClinico` y `ListaEnlazada`. En cada turno terminado, la simulación agrega al historial de la mascota la hora de llegada, hora de atención, tipo y motivo. La simulación no inventa precios ni veterinarios que no aparecen en los datos de la Sesión 8.

### Error de registro y corrección

Al terminar la atención de Kira, se simula que la recepcionista la registra por error en el historial de Luna. El editor deshace esa acción y después registra el turno de Kira en el historial correcto. Al final quedan siete mascotas con una atención cada una; Luna conserva solo su atención por intoxicación y Kira su atención por herida en la pata.

### Validación de sala vacía

Después de atender los siete turnos, la simulación llama una vez más a `Recepcion.llamarSiguiente()`. La cola devuelve `null`, las dos colas permanecen vacías y el reporte imprime que no hay turnos pendientes.

### Tabla final de estructuras

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
| --- | --- | --- | --- |
| `Nodo` | Referencia secuencial | Une una atención con la siguiente | Leer/escribir dato o referencia: O(1) |
| `ListaEnlazada` | Secuencial | Historial por mascota | Agregar inicio/final O(1); buscar/eliminar O(n); insertar después O(n) al localizar/verificar el nodo |
| `Map` | Clave-valor | Índice de historial por mascota | Obtener/crear historial: O(1) promedio |
| `Cola` | FIFO | Turnos de cada categoría | Encolar, desencolar, frente y tamaño: O(1) |
| `Recepcion` | FIFO con prioridad por tipo | Atiende urgencias antes que consultas generales y mantiene FIFO en ambas | Registrar llegada y llamar siguiente: O(1) |
| `Pila` | LIFO | Guarda acciones para deshacer y rehacer | Apilar, desapilar, tope y tamaño: O(1) |
| `Editor` | Acciones reversibles con dos pilas | Corrige registros y restaura eliminaciones | Agregar: O(1) promedio; eliminar, deshacer y rehacer: O(n) por localizar el nodo en el historial |

La simulación recorre los siete turnos en O(n) tiempo y conserva los resultados e historiales en O(n) memoria. `pruebas/recepcion.js` comprueba que el orden y las esperas coincidan con el cálculo manual, que las siete atenciones queden en los historiales correctos, que el error se revierta y que llamar con la sala vacía sea seguro.

## MiniReto 9 — Catálogo recursivo

### Diseño de las funciones

| Función | Caso base | Reducción | Combinación |
| --- | --- | --- | --- |
| `contarServicios(categoria)` | Implícito: una categoría sin subcategorías no hace llamadas y el ciclo no suma ramas. | Procesa cada subcategoría. | Suma los servicios locales y los conteos devueltos por las subcategorías. |
| `listarCatalogo(categoria, nivel)` | Implícito: si no hay subcategorías, termina el recorrido recursivo. | Llama a la misma función para cada subcategoría con `nivel + 1`. | Imprime el nombre y servicios de esta categoría con sangría, además de las salidas de sus ramas. |
| `profundidad(categoria)` | Una categoría sin subcategorías tiene profundidad 1. | Calcula la profundidad de cada subcategoría. | Devuelve 1 más la profundidad máxima de las hijas. |

Con el catálogo original, `contarServicios` devuelve **9** y `profundidad` devuelve **3**. La traza para `contarServicios(Cirugías)` es:

```text
contarServicios(Cirugías): servicios locales 0; espera las ramas
  contarServicios(Esterilización): 2 servicios, sin subcategorías -> devuelve 2
  contarServicios(Limpieza dental): 1 servicio, sin subcategorías -> devuelve 1
Cirugías combina 0 + 2 + 1 -> devuelve 3
```

La prueba agrega una categoría Oftalmología bajo Especializada, con Examen ocular. Sin modificar las funciones, el catálogo extendido cuenta **10 servicios** y su profundidad aumenta a **4**. `listarCatalogo` usa `' '.repeat(...)` para presentar categorías y servicios con su precio.

## MiniReto 10 — Búsqueda, rutas y paquetes

`buscarServicio` revisa primero los servicios locales y retorna inmediatamente al encontrar el nombre; solo si no lo encuentra continúa por las subcategorías. `rutaDeServicio` agrega y retira nombres de una ruta durante el recorrido y la devuelve al hallar el servicio. Ambas devuelven `null` si no existe. `serviciosEnRango` combina los servicios locales que cumplen el intervalo inclusivo con los resultados de las ramas. Las funciones principales delegan el recorrido a auxiliares recursivos.

Las pruebas cubren un servicio de Consultas, uno profundo (Gata) y uno inexistente (Peluquería). La ruta profunda esperada es `Patitas > Cirugías > Esterilización > Gata`. El rango de $80.000 a $150.000 devuelve Consulta a domicilio ($90.000), Dermatología ($110.000), Cardiología ($130.000), Con anestesia ($150.000) y Triple felina ($85.000).

### Descuento del paquete

`sumarPrecios` devuelve el total antes del descuento; `precioPaquete` calcula ese total y aplica el 10 % una sola vez. Para Cirugías: Esterilización suma $630.000 y Limpieza dental suma $150.000; el total es $780.000 y el paquete cuesta **$702.000**.

Si se devuelve cada subpaquete ya descontado y se vuelve a descontar al combinarlo en Cirugías, Esterilización daría $567.000 y Limpieza dental $135.000. El total intermedio sería $702.000, pero otro descuento en Cirugías produciría **$631.800**, incorrecto: se descontó dos veces. La corrección es separar la suma recursiva del descuento final.

## MiniReto 11 — Operaciones recursivas sobre la lista

### Casos base, reducción y combinación

Las funciones auxiliares reciben el nodo actual. Para todas, el caso base es `nodo === null`; el paso recursivo llama con `nodo.siguiente`, así que procesa una lista cada vez más corta.

| Operación recursiva | Reducción | Combinación al regresar |
| --- | --- | --- |
| `tamanioRecursivo` | Avanza al nodo siguiente. | Suma 1 al tamaño del resto. |
| `costoTotalRecursivo` | Avanza al nodo siguiente. | Suma el costo actual (o 0 si no hay costo numérico) al total del resto. |
| `buscarRecursivo` | Si no coincide, avanza al siguiente nodo. | Devuelve el nodo actual si coincide; si no, devuelve el resultado del resto. |
| `imprimirAlReves` | Llega primero hasta el último nodo. | Imprime el dato al volver de la llamada, usando la pila de llamadas como orden inverso sin arreglos ni pila explícita. |

Traza de `tamanioRecursivo` para las tres atenciones de Lola:

```text
contar(vacunación) espera 1 + contar(control)
  contar(control) espera 1 + contar(limpieza)
    contar(limpieza) espera 1 + contar(null)
      contar(null) devuelve 0
    limpieza devuelve 1
  control devuelve 2
vacunación devuelve 3
```

### Comparación de memoria y decisión

| Operación | Iterativa: tiempo / memoria | Recursiva: tiempo / memoria de llamadas |
| --- | --- | --- |
| Contar nodos | O(n) / O(1) | O(n) / O(n) |
| Sumar costos | O(n) / O(1) | O(n) / O(n) |
| Buscar | O(n) / O(1) | O(n) / O(n) |
| Imprimir al revés | O(n) / O(n) con estructura auxiliar explícita | O(n) / O(n) por pila de llamadas |

`pruebas/listaRecursiva.js` compara conteo, costos y búsqueda iterativa/recursiva con los historiales reales de Lola, Toby y Mía; también comprueba el orden inverso y los casos de lista vacía. La lista de 100.000 nodos produce `RangeError: Maximum call stack size exceeded` en `tamanioRecursivo`: cada llamada conserva un contexto hasta regresar y el entorno no permite acumular cien mil llamadas.

Para el motor oficial se conservan las versiones iterativas para recorrer historiales de tamaño variable, porque usan memoria auxiliar O(1) y no desbordan la pila con entradas largas. Las versiones recursivas quedan como demostración y son claras para listas cortas; su espacio adicional O(n) limita su uso práctico.

## MiniReto 12 — Lanzamiento Patitas v1.0

`node demo.js` presenta el producto en cinco secciones: catálogo jerárquico, simulación de la recepción, corrección con deshacer/rehacer, historiales finales y búsqueda/ruta/precio de paquete. `node pruebas/todo.js` verifica estructuras, casos borde y la integración, indicando `OK` o `FALLA`.

### Resumen de los doce minirretos

| MiniReto | Resultado | Estructura o decisión |
| ---: | --- | --- |
| 1 | Nodo, cadena manual de Lola, recorrido y efecto de perder un enlace. | `Nodo` guarda el dato y referencia al siguiente. |
| 2 | Historial enlazado con inserciones al inicio y al final. | `ListaEnlazada` conserva cabeza y cola para insertar en O(1). |
| 3 | Búsqueda, inserción después de un nodo, eliminación y casos borde. | Actualización de cabeza, cola y tamaño al modificar enlaces. |
| 4 | Historial por mascota, reporte, vacunaciones y lista contra arreglo. | `Map` indexa listas enlazadas por mascota. |
| 5 | Sala de espera FIFO y medición frente a `push`/`shift`. | Cola enlazada evita desplazar turnos al desencolar. |
| 6 | Simulación con urgencias y promedios de espera. | Dos colas FIFO con prioridad para urgencias. |
| 7 | Acciones reversibles y secuencia de deshacer/rehacer. | Dos pilas LIFO; una acción nueva invalida rehacer. |
| 8 | Integración de recepción, historiales y corrección de un error. | `Editor` registra cada atención y revierte la asignación incorrecta. |
| 9 | Conteo, listado y profundidad de un catálogo anidado. | Recursión sobre categorías con forma uniforme. |
| 10 | Búsqueda profunda, rutas, rangos y paquetes. | Auxiliares recursivos; el descuento se aplica una sola vez. |
| 11 | Operaciones recursivas de lista y prueba de desbordamiento. | Se conserva iteración como opción oficial para listas largas. |
| 12 | Demo integrada, pruebas finales, README y lanzamiento v1.0. | Módulos separados por estructuras y dominio. |

El código de la semana está en JavaScript con Node.js. El repositorio conserva un commit separado por cada MiniReto, del 1 al 12.
