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

`npm run test:watch` inicia Vitest en modo de observación. En esta Fase A, las
pruebas describen el contrato y fallan intencionalmente porque la lógica de
`src/carrito.js` está pendiente de implementación.

## Estructura

- `src/carrito.js`: API inicial del carrito; implementación pendiente.
- `tests/carrito.test.js`: pruebas del contrato y de los RF-01 a RF-05.
- `docs/matriz-casos.md`: casos normales, de borde e inválidos y reflexión.
- `.github/workflows/tests.yml`: ejecución de pruebas en GitHub Actions.
