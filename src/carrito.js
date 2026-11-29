export class CarritoCompras {
  #productos;
  #descuento;

  constructor() {
    this.#productos = [];
    this.#descuento = 0;
  }

  agregarProducto(producto) {
    this.#productos.push(producto);
  }

  actualizarCantidad() {
    throw new Error("Pendiente de implementar: actualizarCantidad");
  }

  eliminarProducto() {
    throw new Error("Pendiente de implementar: eliminarProducto");
  }

  establecerDescuento(porcentaje) {
    this.#descuento = porcentaje;
  }

  obtenerSubtotal() {
    return this.#productos.reduce(
      (subtotal, producto) => subtotal + producto.precio * producto.cantidad,
      0,
    );
  }

  obtenerTotal() {
    const subtotal = this.obtenerSubtotal();
    const proporcionRestante = (100 - this.#descuento) / 100;
    return subtotal * proporcionRestante;
  }
}
