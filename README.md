# Tarea 3: carrito de compras con TDD

Proyecto Node.js para desarrollar un carrito de compras mediante el ciclo
rojo–verde–refactor con Vitest.

## Requisitos

- Node.js 20 o posterior y npm.

## Instalación y pruebas

```bash
npm ci
npm test
npm run coverage
```

`npm run test:watch` inicia Vitest en modo de observación. La suite de Vitest
verifica el contrato del carrito. `npm run coverage` ejecuta la misma suite y
genera cobertura de líneas, funciones y ramas con el proveedor V8.

El workflow de GitHub Actions ejecuta cobertura en cada `push` y
`pull_request`. El análisis de ramas descubiertas y los límites de la métrica
están en [`docs/cobertura.md`](./docs/cobertura.md).

## Estructura

- `src/carrito.js`: implementación del carrito y sus validaciones.
- `tests/carrito.test.js`: pruebas del contrato y de los RF-01 a RF-05.
- `docs/matriz-casos.md`: casos normales, de borde e inválidos y reflexión.
- `docs/evidencias-tdd.md`: bitácora y transcripciones de los tres ciclos TDD.
- `docs/cobertura.md`: análisis de cobertura y reflexión de la Fase C.
- `.github/workflows/tests.yml`: ejecución de pruebas en GitHub Actions.
