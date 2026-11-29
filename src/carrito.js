export class CarritoCompras {
  #productos;

  constructor() {
    this.#productos = [];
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

  establecerDescuento() {
    throw new Error("Pendiente de implementar: establecerDescuento");
  }

  obtenerSubtotal() {
    return this.#productos.reduce(
      (subtotal, producto) => subtotal + producto.precio * producto.cantidad,
      0,
    );
  }

  obtenerTotal() {
    return this.obtenerSubtotal();
  }
}
