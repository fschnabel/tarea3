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
