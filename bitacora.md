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
