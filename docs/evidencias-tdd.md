# Evidencias TDD

## Ciclo 1: agregar productos y calcular subtotal

- **RED** — Transcripción completa de la ejecución: [red-ciclo-1.txt](./red-ciclo-1.txt).
  Se ejecutó Vitest 4.1.12 con `-t agrega`; las 2 pruebas seleccionadas
  fallaron (23 omitidas) porque `agregarProducto` está pendiente. Código de
  salida: `1`.
- **GREEN** — Implementación mínima de lista, alta y cálculo de subtotal/total.
  Transcripción: [green-ciclo-1.txt](./green-ciclo-1.txt). Las 2 pruebas
  seleccionadas pasaron (23 omitidas); código de salida: `0`.
- **REFACTOR** — Se encapsuló la lista de productos en un campo privado
  (`#productos`). Las mismas 2 pruebas pasaron (23 omitidas); transcripción:
  [refactor-ciclo-1.txt](./refactor-ciclo-1.txt), código de salida: `0`.
- **Commits** — Los realiza el estudiante tras revisar cada paso.

## Ciclo 2: calcular descuentos y respetar sus límites

- **RED** — Transcripción completa: [red-ciclo-2.txt](./red-ciclo-2.txt).
  Se seleccionaron el cálculo de descuento y los límites 0 %/100 %: 3 pruebas
  fallaron y 22 fueron omitidas porque `establecerDescuento` sigue pendiente.
  Código de salida: `1`.
- **GREEN** — Se agregó el almacenamiento del porcentaje y el cálculo del
  total descontado. Transcripción: [green-ciclo-2.txt](./green-ciclo-2.txt).
  Las 3 pruebas seleccionadas pasaron (22 omitidas); código de salida: `0`.
- **REFACTOR** — Se calculó la proporción restante del subtotal antes de
  obtener el total. La misma selección mantuvo las 3 pruebas aprobadas
  (22 omitidas); transcripción: [refactor-ciclo-2.txt](./refactor-ciclo-2.txt),
  código de salida: `0`.

## Ciclo 3: gestionar productos y validar entradas

- **RED** — Se agregaron casos de ID inexistente para actualizar y eliminar;
  ambos deben lanzar `RangeError` sin modificar el carrito. La ejecución
  seleccionó esos casos junto con actualización/eliminación y validaciones de
  precio, cantidad, descuento, ID y nombre. Transcripción completa:
  [red-ciclo-3.txt](./red-ciclo-3.txt). Fallaron 20 pruebas y 7 fueron
  omitidas; código de salida: `1`.
- **GREEN** — Se implementaron actualización/eliminación, validación de
  producto y validación de precio, cantidad y descuento. Transcripción:
  [green-ciclo-3.txt](./green-ciclo-3.txt). Pasaron 20 pruebas y 7 fueron
  omitidas; código de salida: `0`.
- **REFACTOR** — Se extrajo la búsqueda del índice del producto a un método
  privado compartido por actualización y eliminación. La suite completa pasó:
  27/27 pruebas; transcripción: [refactor-ciclo-3.txt](./refactor-ciclo-3.txt),
  código de salida: `0`.

## Reflexión B

Al fallar las pruebas para operaciones sobre un ID inexistente, concreté que
actualizar o eliminar debe lanzar `RangeError` claro y conservar el carrito,
en vez de ignorar silenciosamente la operación. Añadí pruebas para ambos
casos antes de implementar ese comportamiento.
