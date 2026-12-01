const inventario = [
    { id: 1, nombre: "Mouse", precio: 0, stock: 10 },
    { id: 2, nombre: "Teclado Mecánico", precio: 80, stock: 0 },
    { id: 3, nombre: "Monitor 24", precio: 190, stock: 5 },
    { id: 4, nombre: "Cable HDMI", precio: 15, stock: 12 }
];

function eliminarProducto(lista, idEliminar) {
    return lista.filter(item => item.id !== idEliminar)


}
function buscarProductoPorId(lista, idABuscar) {
    return lista.find(producto => producto.id === idABuscar)
}


// console.log(eliminarProducto(inventario, 3))
// console.log(buscarProductoPorId(inventario, 4))

function hayProductosAgostados(lista) {
    return lista.some(producto => producto.stock === 0)
}

function todosTienenPrecioValido(lista) {
    return lista.every(producto => producto.precio > 0)
}


console.log(todosTienenPrecioValido(inventario))
console.log(hayProductosAgostados(inventario))
