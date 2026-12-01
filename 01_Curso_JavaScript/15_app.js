// ==============================================================
// 15_app.js  (Archivo B: El programa principal)
// ==============================================================

// Aquí IMPORTAMOS las herramientas desde './15_herramientas'
// usando: const { ... } = require('./15_herramientas');


const { calcularTotalConIva, formatearMoneada } = require('./15_herramientas')
const { Carrito } = require('./15_carrito')
// const { funcionA, funcionB } = require('./15_herramientas');


const compra = new Carrito()

console.log(compra.agregar(`camisa`, 100))
console.log(compra.agregar(`pantalon`, 100))
console.log(compra.agregar(`juguete`, 100))


console.log(`Subtotal carrito :$${compra.obtenerTotal()}`)
console.log(`total con IVA :${formatearMoneada(calcularTotalConIva(compra.obtenerTotal()))}`)
