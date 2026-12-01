

function calcularTotal(descuento, ...Precios) {
    return Precios.reduce((acumulador, precio) => acumulador + precio, 0) - descuento
}

console.log(calcularTotal(10, 20, 10))