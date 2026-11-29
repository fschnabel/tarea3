import { describe, expect, it } from "vitest";
import { CarritoCompras } from "../src/carrito.js";

function expectError(action, ErrorType, messagePattern) {
  let thrown;
  try {
    action();
  } catch (error) {
    thrown = error;
  }

  expect(thrown).toBeInstanceOf(ErrorType);
  expect(thrown.message).toMatch(messagePattern);
}

describe("CarritoCompras", () => {
  it("RF-01: agrega un producto y calcula su subtotal", () => {
    const carrito = new CarritoCompras();

    carrito.agregarProducto({
      id: "p-1",
      nombre: "Cuaderno",
      precio: 12.5,
      cantidad: 2,
    });

    expect(carrito.obtenerSubtotal()).toBe(25);
    expect(carrito.obtenerTotal()).toBe(25);
  });

  it("RF-01: agrega más de un producto", () => {
    const carrito = new CarritoCompras();
    carrito.agregarProducto({
      id: "p-1",
      nombre: "Cuaderno",
      precio: 12,
      cantidad: 2,
    });
    carrito.agregarProducto({
      id: "p-2",
      nombre: "Lápiz",
      precio: 3,
      cantidad: 4,
    });

    expect(carrito.obtenerSubtotal()).toBe(36);
  });

  it("RF-02: devuelve subtotal y total iguales sin descuento", () => {
    const carrito = new CarritoCompras();
    carrito.agregarProducto({
      id: "p-1",
      nombre: "Libro",
      precio: 20,
      cantidad: 3,
    });

    expect(carrito.obtenerSubtotal()).toBe(60);
    expect(carrito.obtenerTotal()).toBe(60);
  });

  it("RF-02, RF-03: aplica un descuento al subtotal", () => {
    const carrito = new CarritoCompras();
    carrito.agregarProducto({
      id: "p-1",
      nombre: "Libro",
      precio: 50,
      cantidad: 2,
    });
    carrito.establecerDescuento(10);

    expect(carrito.obtenerSubtotal()).toBe(100);
    expect(carrito.obtenerTotal()).toBe(90);
  });

  it("RF-02: carrito vacío tiene subtotal y total cero", () => {
    const carrito = new CarritoCompras();

    expect(carrito.obtenerSubtotal()).toBe(0);
    expect(carrito.obtenerTotal()).toBe(0);
  });

  it.each([
    ["0 %", 0, 100],
    ["100 %", 100, 0],
  ])("RF-03: acepta el límite de descuento %s", (_caso, descuento, totalEsperado) => {
    const carrito = new CarritoCompras();
    carrito.agregarProducto({
      id: "p-1",
      nombre: "Libro",
      precio: 100,
      cantidad: 1,
    });
    carrito.establecerDescuento(descuento);

    expect(carrito.obtenerTotal()).toBe(totalEsperado);
  });

  it("RF-04: actualiza la cantidad de un producto", () => {
    const carrito = new CarritoCompras();
    carrito.agregarProducto({
      id: "p-1",
      nombre: "Libro",
      precio: 10,
      cantidad: 2,
    });

    carrito.actualizarCantidad("p-1", 5);

    expect(carrito.obtenerSubtotal()).toBe(50);
  });

  it("RF-04: elimina el producto indicado", () => {
    const carrito = new CarritoCompras();
    carrito.agregarProducto({
      id: "p-1",
      nombre: "Libro",
      precio: 10,
      cantidad: 2,
    });
    carrito.agregarProducto({
      id: "p-2",
      nombre: "Lápiz",
      precio: 2,
      cantidad: 3,
    });

    carrito.eliminarProducto("p-1");

    expect(carrito.obtenerSubtotal()).toBe(6);
  });

  it.each([
    ["actualizar", (carrito) => carrito.actualizarCantidad("missing", 2)],
    ["eliminar", (carrito) => carrito.eliminarProducto("missing")],
  ])("RF-04: rechaza %s un ID inexistente con error claro", (_accion, operation) => {
    const carrito = new CarritoCompras();
    carrito.agregarProducto({
      id: "p-1",
      nombre: "Libro",
      precio: 10,
      cantidad: 1,
    });

    expectError(() => operation(carrito), RangeError, /no existe/i);
    expect(carrito.obtenerSubtotal()).toBe(10);
  });

  it.each([
    ["precio negativo", { id: "p-1", nombre: "Libro", precio: -1, cantidad: 1 }],
    ["precio cero", { id: "p-1", nombre: "Libro", precio: 0, cantidad: 1 }],
  ])("RF-05: rechaza el %s con un error claro", (_caso, producto) => {
    const carrito = new CarritoCompras();

    expectError(() => carrito.agregarProducto(producto), RangeError, /precio/i);
  });

  it("RF-05: rechaza un precio que no sea numérico", () => {
    const carrito = new CarritoCompras();

    expectError(
      () =>
        carrito.agregarProducto({
          id: "p-1",
          nombre: "Libro",
          precio: "10",
          cantidad: 1,
        }),
      TypeError,
      /precio/i,
    );
  });

  it.each([
    ["infinito", Infinity],
    ["NaN", NaN],
  ])("RF-05: rechaza un precio %s", (_caso, precio) => {
    const carrito = new CarritoCompras();

    expectError(
      () =>
        carrito.agregarProducto({
          id: "p-1",
          nombre: "Libro",
          precio,
          cantidad: 1,
        }),
      RangeError,
      /precio/i,
    );
  });

  it.each([
    ["cero", 0],
    ["negativa", -1],
    ["decimal", 1.5],
  ])("RF-01, RF-05: rechaza una cantidad %s con un error claro", (_caso, cantidad) => {
    const carrito = new CarritoCompras();

    expectError(
      () =>
        carrito.agregarProducto({
          id: "p-1",
          nombre: "Libro",
          precio: 10,
          cantidad,
        }),
      RangeError,
      /cantidad/i,
    );
  });

  it("RF-05: rechaza una cantidad que no sea numérica", () => {
    const carrito = new CarritoCompras();

    expectError(
      () =>
        carrito.agregarProducto({
          id: "p-1",
          nombre: "Libro",
          precio: 10,
          cantidad: "2",
        }),
      TypeError,
      /cantidad/i,
    );
  });

  it.each([
    ["infinita", Infinity],
    ["NaN", NaN],
  ])("RF-05: rechaza una cantidad %s", (_caso, cantidad) => {
    const carrito = new CarritoCompras();

    expectError(
      () =>
        carrito.agregarProducto({
          id: "p-1",
          nombre: "Libro",
          precio: 10,
          cantidad,
        }),
      RangeError,
      /cantidad/i,
    );
  });

  it("RF-04, RF-05: rechaza una cantidad inválida al actualizar", () => {
    const carrito = new CarritoCompras();
    carrito.agregarProducto({
      id: "p-1",
      nombre: "Libro",
      precio: 10,
      cantidad: 1,
    });

    expectError(
      () => carrito.actualizarCantidad("p-1", 0),
      RangeError,
      /cantidad/i,
    );
    expect(carrito.obtenerSubtotal()).toBe(10);
  });

  it.each([
    ["cadena", "2", TypeError],
    ["fraccionaria", 1.5, RangeError],
  ])("RF-04, RF-05: rechaza cantidad %s al actualizar", (_caso, cantidad, ErrorType) => {
    const carrito = new CarritoCompras();
    carrito.agregarProducto({
      id: "p-1",
      nombre: "Libro",
      precio: 10,
      cantidad: 1,
    });

    expectError(
      () => carrito.actualizarCantidad("p-1", cantidad),
      ErrorType,
      /cantidad/i,
    );
    expect(carrito.obtenerSubtotal()).toBe(10);
  });

  it.each([
    ["descuento negativo", -0.01],
    ["descuento superior a 100 %", 100.01],
  ])("RF-03, RF-05: rechaza el %s con un error claro", (_caso, descuento) => {
    const carrito = new CarritoCompras();

    expectError(
      () => carrito.establecerDescuento(descuento),
      RangeError,
      /descuento/i,
    );
  });

  it("RF-05: rechaza descuentos que no sean números", () => {
    const carrito = new CarritoCompras();

    expectError(
      () => carrito.establecerDescuento("10"),
      TypeError,
      /descuento/i,
    );
  });

  it("RF-05: rechaza descuentos no finitos", () => {
    const carrito = new CarritoCompras();

    expectError(
      () => carrito.establecerDescuento(Infinity),
      RangeError,
      /descuento/i,
    );
  });

  it("RF-05: rechaza descuento NaN", () => {
    const carrito = new CarritoCompras();

    expectError(
      () => carrito.establecerDescuento(NaN),
      RangeError,
      /descuento/i,
    );
  });

  it.each([
    ["ID ausente", { nombre: "Libro", precio: 10, cantidad: 1 }],
    ["ID vacío", { id: "", nombre: "Libro", precio: 10, cantidad: 1 }],
    ["nombre ausente", { id: "p-1", precio: 10, cantidad: 1 }],
    ["nombre vacío", { id: "p-1", nombre: "", precio: 10, cantidad: 1 }],
  ])("RF-01: rechaza un producto con %s", (_caso, producto) => {
    const carrito = new CarritoCompras();

    expectError(
      () => carrito.agregarProducto(producto),
      TypeError,
      /id|nombre/i,
    );
  });

  it.each([
    ["ID numérico", { id: 1, nombre: "Libro", precio: 10, cantidad: 1 }, /id/i],
    ["nombre numérico", { id: "p-1", nombre: 2, precio: 10, cantidad: 1 }, /nombre/i],
  ])("RF-01: rechaza un producto con %s", (_caso, producto, messagePattern) => {
    const carrito = new CarritoCompras();

    expectError(
      () => carrito.agregarProducto(producto),
      TypeError,
      messagePattern,
    );
  });

  it.each([
    ["null", null],
    ["una cadena", "producto"],
  ])("RF-05: rechaza un producto que no sea objeto (%s)", (_caso, producto) => {
    const carrito = new CarritoCompras();

    expectError(
      () => carrito.agregarProducto(producto),
      TypeError,
      /producto/i,
    );
  });
});
