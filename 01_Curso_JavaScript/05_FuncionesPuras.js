


const carrito = [
    { nombre: "Mouse", precio: 20 },
    { nombre: "Teclado", precio: 50 },
    { nombre: "Cable HDMI", precio: 10 }
];

const ram = { nombre: "Ram", precio: 100 }

function calcularFacturas(items, impuesto = 0.16, envio = 10) {

    const subTotal = items.reduce((acumulador, { precio }) => acumulador + precio, 0)
    const montoImpuesto = subTotal * impuesto
    const total = subTotal + montoImpuesto + envio

    return {
        subTotal,
        montoImpuesto,
        envio,
        total
    }
}

function agregarItem(lista, nuevoItem) {
    return [...lista, nuevoItem]
}

function aplicarDescuento(lista, nombrProducto, descuentoPorcentaje) {

    return lista.map((objeto) => {
        if ((objeto.nombre) === nombrProducto) {
            return { ...objeto, precio: objeto.precio * (1 - descuentoPorcentaje) }
        } else {
            return objeto
        }
    })
}

console.log(calcularFacturas(carrito))
// console.log(calcularFacturas(carrito, 0.16, 0))
// console.log(agregarItem(carrito, ram))
console.log(aplicarDescuento(carrito, `Mouse`, 0.10))