# Tarea 3: carrito de compras con TDD

Proyecto Node.js para desarrollar un carrito de compras mediante el ciclo
rojo–verde–refactor con Vitest.

## Requisitos

- Node.js 20 o posterior y npm.

## Instalación y pruebas

```bash
npm ci
npm test
```

`npm run test:watch` inicia Vitest en modo de observación. La suite de Vitest
verifica el contrato del carrito y pasa con la implementación actual.

## Estructura

- `src/carrito.js`: implementación del carrito y sus validaciones.
- `tests/carrito.test.js`: pruebas del contrato y de los RF-01 a RF-05.
- `docs/matriz-casos.md`: casos normales, de borde e inválidos y reflexión.
- `docs/evidencias-tdd.md`: bitácora y transcripciones de los tres ciclos TDD.
- `.github/workflows/tests.yml`: ejecución de pruebas en GitHub Actions.
