# Fase C: pruebas y cobertura

## Comandos

- `npm test`: ejecuta todas las pruebas.
- `npm run coverage`: ejecuta las pruebas y muestra qué partes del programa
  fueron comprobadas.
- GitHub Actions ejecuta las pruebas con cobertura cada vez que se suben
  cambios o se propone unir cambios al proyecto.

## Qué encontramos

Al principio pasaron las 27 pruebas, pero quedó sin comprobar qué ocurría si se
intentaba agregar algo que no fuera un producto, como `null` o una cadena.
La cobertura inicial fue de 95,83 % en las distintas decisiones del programa.

Agregamos pruebas para ese caso y para otros datos inválidos: precios o
cantidades infinitas, `NaN`, ID o nombre de tipo incorrecto y cambios de
cantidad inválidos. Con esas pruebas, el total llegó a 38 y la cobertura
reportó 100 % en las partes medidas.

- Resultado inicial: [cobertura-inicial.txt](./cobertura-inicial.txt).
- Después de agregar pruebas: [cobertura-ampliada.txt](./cobertura-ampliada.txt).
- Resultado después de ordenar el código: [cobertura-final.txt](./cobertura-final.txt).

## Mejora del código

Ordené la validación del producto en una función aparte. Así, agregar un
producto primero comprueba sus datos y luego lo guarda. Después del cambio,
las 38 pruebas siguieron pasando.

## Reflexión C

La cobertura indica qué partes del código se ejecutaron durante las pruebas.
No confirma que las pruebas sean suficientes ni que sus resultados esperados
sean correctos. Por eso, incluso con un 100 %, todavía puede haber errores en
situaciones que no se probaron.

La siguiente mejora que priorizaría es acordar cómo se redondean los precios y
descuentos con decimales y agregar pruebas para esos casos.
