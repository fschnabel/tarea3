function validarNumero(valor, campo) {
  if (typeof valor !== "number") {
    throw new TypeError(`El ${campo} debe ser un número.`);
  }
  if (!Number.isFinite(valor)) {
    throw new RangeError(`El ${campo} debe ser finito.`);
  }
}

function validarTextoRequerido(valor, campo) {
  if (typeof valor !== "string" || valor.trim() === "") {
    throw new TypeError(`El ${campo} debe ser una cadena no vacía.`);
  }
}

function validarPrecio(precio) {
  validarNumero(precio, "precio");
  if (precio <= 0) {
    throw new RangeError("El precio debe ser mayor que cero.");
  }
}

function validarCantidad(cantidad) {
  validarNumero(cantidad, "cantidad");
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    throw new RangeError("La cantidad debe ser un entero positivo.");
  }
}

function validarDescuento(porcentaje) {
  validarNumero(porcentaje, "descuento");
  if (porcentaje < 0 || porcentaje > 100) {
    throw new RangeError("El descuento debe estar entre 0 y 100.");
  }
}

function validarProducto(producto) {
  if (typeof producto !== "object" || producto === null) {
    throw new TypeError("El producto debe ser un objeto.");
  }

  const { id, nombre, precio, cantidad } = producto;
  validarTextoRequerido(id, "ID");
  validarTextoRequerido(nombre, "nombre");
  validarPrecio(precio);
  validarCantidad(cantidad);
  return { id, nombre, precio, cantidad };
}

export class CarritoCompras {
  #productos;
  #descuento;

  constructor() {
    this.#productos = [];
    this.#descuento = 0;
  }

  agregarProducto(producto) {
    this.#productos.push(validarProducto(producto));
  }

  #buscarIndiceProducto(id) {
    const indice = this.#productos.findIndex((producto) => producto.id === id);
    if (indice === -1) {
      throw new RangeError(`No existe un producto con ID "${id}".`);
    }
    return indice;
  }

  actualizarCantidad(id, cantidad) {
    validarCantidad(cantidad);
    const indice = this.#buscarIndiceProducto(id);
    this.#productos[indice] = { ...this.#productos[indice], cantidad };
  }

  eliminarProducto(id) {
    this.#productos.splice(this.#buscarIndiceProducto(id), 1);
  }

  establecerDescuento(porcentaje) {
    validarDescuento(porcentaje);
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
