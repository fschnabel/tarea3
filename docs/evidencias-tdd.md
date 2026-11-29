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
