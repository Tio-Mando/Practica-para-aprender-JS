// ==============================================================
// 15_carrito.js  (Archivo C: Clase exportable)
// ==============================================================

// Crea la clase Carrito:
// - constructor(): inicializa this.productos = []
// - agregar(nombre, precio): agrega { nombre, precio } a this.productos
// - obtenerTotal(): suma los precios con .reduce() y devuelve el total
//
// Al final, expórtala con: module.exports = { Carrito };
class Carrito {
    constructor() {
        this.product = []
    }

    agregar(nombre, precio) {
        return this.product.push({
            nombre,
            precio
        })
    }

    obtenerTotal() {
        return this.product.reduce((acc, producto) => {
            return acc + producto.precio
        }, 0)
    }

}

// const carrito1 = new Carrito
// console.log(carrito1.agregar(`camisa`, 100))
// console.log(carrito1.agregar(`camisa`, 4500))
// console.log(carrito1.agregar(`camisa`, 100))
// console.log(carrito1.agregar(`camisa`, 100))
// console.log(carrito1.obtenerTotal())


module.exports = { Carrito }