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
