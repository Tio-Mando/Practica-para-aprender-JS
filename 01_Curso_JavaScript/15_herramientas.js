// ==============================================================
// 15_herramientas.js  (Archivo A: La caja de herramientas)
// ==============================================================

// Aquí solo definimos funciones útiles y las EXPORTAMOS al final
// para que otros archivos las puedan usar.

// 1. Crea calcularTotalConIVA(precio) -> devuelve precio * 1.16
// 2. Crea formatearMoneda(monto)      -> devuelve `$${monto.toFixed(2)}`
// 3. Exporta ambas funciones al final con module.exports = { ... }

function calcularTotalConIva(monto){
     return monto * 1.16
}

function formatearMoneada(monto){
    return `$${monto.toFixed(2)}`
}

// console.log(calcularTotalConIva(50))
// console.log(formatearMoneada(50))

module.exports = {calcularTotalConIva, formatearMoneada}
