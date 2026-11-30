# Tarea 3: carrito de compras con TDD

Proyecto Node.js que implementa un carrito de compras mediante pruebas
automatizadas con Vitest.

## Requisitos

- Git.
- Node.js 20 o posterior y npm.
- Conexión a Internet durante la instalación inicial.

Comprueba las versiones instaladas:

```bash
node --version
npm --version
```

## Instalación limpia y reproducción

Clona el repositorio y entra en su carpeta:

```bash
git clone https://github.com/fschnabel/tarea3.git
cd tarea3
```

Instala exactamente las dependencias guardadas en el archivo de bloqueo y
ejecuta las pruebas:

```bash
npm ci
npm test
npm run coverage
```

Al finalizar, Vitest debe informar **38 pruebas aprobadas**. La cobertura
actual es 100 % en líneas, funciones y ramas. `npm ci` puede volver a
ejecutarse para recrear la instalación desde el archivo de bloqueo
`package-lock.json`; `node_modules/` no forma parte del repositorio.

Para dejar Vitest observando cambios mientras desarrollas:

```bash
npm run test:watch
```

## Integración continua

GitHub Actions ejecuta `npm ci` y `npm run coverage` en cada `push` y
`pull_request`. El workflow está en
[`tests.yml`](./.github/workflows/tests.yml).

## Archivos principales

- `src/carrito.js`: carrito y validaciones.
- `tests/carrito.test.js`: pruebas de RF-01 a RF-05 y casos negativos.
- `docs/matriz-casos.md`: tabla de casos y decisiones aclaradas al probar.
- `docs/evidencias-tdd.md`: resumen de los tres ciclos TDD.
- `docs/cobertura.md`: explicación de la cobertura y reflexión C.
- `docs/informe-fase-c.pdf`: informe completo de la actividad.
