# Fase A: matriz de casos de prueba

## Contrato de prueba

La unidad bajo prueba será `CarritoCompras`, exportada desde
`src/carrito.js`. Su contrato público para esta fase es:

- `agregarProducto({ id, nombre, precio, cantidad })`
- `actualizarCantidad(id, cantidad)`
- `eliminarProducto(id)`
- `establecerDescuento(porcentaje)`
- `obtenerSubtotal()` y `obtenerTotal()`

Los errores de tipo deben ser `TypeError` y los valores numéricos fuera de
rango deben ser `RangeError`; el mensaje debe identificar el campo inválido.
Para esta entrega, ID y nombre son cadenas obligatorias no vacías, el precio
debe ser mayor que cero y la cantidad debe ser un entero positivo. El descuento
acepta ambos extremos, 0 % y 100 %.

## Casos y resultados esperados

| ID | Requisito | Tipo | Entrada/acción | Resultado esperado |
|---|---|---|---|---|
| A-01 | RF-01 | Normal | Agregar Cuaderno, precio 12.50, cantidad 2 | Subtotal y total `25`. |
| A-02 | RF-01 | Normal | Agregar dos productos | Subtotal igual a la suma de ambos productos (`36`). |
| A-03 | RF-02 | Normal | Producto a `20` por `3`, sin descuento | Subtotal y total `60`. |
| A-04 | RF-02, RF-03 | Normal | Subtotal `100`, descuento `10 %` | Subtotal `100`, total `90`. |
| A-05 | RF-02 | Borde | Carrito vacío | Subtotal y total `0`. |
| A-06 | RF-03 | Borde | Descuento `0 %` | Total sin reducción (`100`). |
| A-07 | RF-03 | Borde | Descuento `100 %` | Total `0`, nunca negativo. |
| A-08 | RF-04 | Normal | Cambiar cantidad de 2 a 5 para producto de precio `10` | Subtotal actualizado a `50`. |
| A-09 | RF-04 | Normal | Eliminar uno de dos productos | Subtotal incluye únicamente el producto restante (`6`). |
| A-10 | RF-05 | Inválido | Agregar producto con precio `-1` | `RangeError` con mensaje que identifica el precio. |
| A-11 | RF-01, RF-05 | Inválido | Agregar producto con precio `0` | `RangeError` con mensaje que identifica el precio. |
| A-12 | RF-01, RF-05 | Inválido | Cantidad `0`, negativa o fraccionaria | `RangeError` con mensaje que identifica la cantidad. |
| A-13 | RF-03, RF-05 | Inválido | Descuento `-0.01` o `100.01` | `RangeError` con mensaje que identifica el descuento. |
| A-14 | RF-05 | Inválido | Descuento `"10"` (cadena) | `TypeError` con mensaje que identifica el descuento. |
| A-15 | RF-01 | Inválido | ID o nombre ausente o vacío | `TypeError` con mensaje que identifica el campo requerido. |
| A-16 | RF-05 | Inválido | Precio `"10"` o cantidad `"2"` (cadenas) | `TypeError` con mensaje que identifica el campo no numérico. |
| A-17 | RF-05 | Inválido | Descuento infinito | `RangeError` con mensaje que identifica el descuento. |
| A-18 | RF-04, RF-05 | Inválido | Cambiar la cantidad existente a `0` | `RangeError`; cantidad y subtotal originales se conservan. |
| A-19 | RF-04 | Inválido | Actualizar o eliminar un ID que no existe | `RangeError` con mensaje claro; el carrito no se modifica. |

## Casos negativos ampliados en Fase C

| ID | Requisito | Entrada | Resultado esperado |
|---|---|---|---|
| C-01 | RF-05 | Producto `null` o cadena | `TypeError` indicando que el producto debe ser un objeto. |
| C-02 | RF-01 | ID o nombre numérico | `TypeError` indicando el campo que debe ser texto. |
| C-03 | RF-05 | Precio infinito o `NaN` | `RangeError` indicando que el precio debe ser finito. |
| C-04 | RF-01, RF-05 | Cantidad infinita o `NaN` | `RangeError` indicando que la cantidad debe ser finita. |
| C-05 | RF-04, RF-05 | Actualizar cantidad con cadena o fracción | `TypeError` o `RangeError`; cantidad anterior y subtotal se conservan. |
| C-06 | RF-03, RF-05 | Descuento `NaN` | `RangeError` indicando que el descuento debe ser finito. |

Estas pruebas negativas, junto con el resto de la suite, se ejecutan mediante
`npm test` y `npm run coverage`.

## Reflexión A

Al escribir las pruebas se aclaró que “cantidad positiva” significa una unidad
entera positiva, que un producto de precio cero se rechaza y que ID y nombre
deben ser cadenas no vacías. También quedaron explícitos los límites del
descuento: 0 % es válido y 100 % produce un total exactamente cero.

## Estado TDD

Los 38 casos automatizados están en `tests/carrito.test.js`. La implementación
pasó la suite completa tras tres ciclos RED–GREEN–REFACTOR; las transcripciones
están registradas en `evidencias-tdd.md`.
