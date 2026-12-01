// ==============================================================
// 13_MapSetYObjetos.js
// ==============================================================

// --- HERRAMIENTAS PRO PARA OBJETOS, SET Y MAP ---
// Los objetos { } normales NO tienen .map(), .filter() ni .reduce().
// Para recorrerlos y transformarlos, JavaScript nos da 3 llaves maestras:
//   - Object.keys(obj)    -> Array con solo las claves
//   - Object.values(obj)  -> Array con solo los valores
//   - Object.entries(obj) -> Array de parejas [clave, valor]


// ==============================================================
// RETO 1: Reporte de Ventas con Object.entries / Object.values
// ==============================================================
const ventasHoy = {
    carne: 45,
    pollo: 30,
    queso: 60,
    pabellon: 15
};

// Crea la función generarReporte(ventas) debajo de esta línea:
function generarReporte(ventas) {
    const objetoAArray = Object.values(ventas)
    const objetoAArrayPares = Object.entries(ventas)

    const totalventas = objetoAArray.reduce((acumulador, valor) => {
        return acumulador + valor
    }, 0)

    const saboresEstrella = objetoAArrayPares
        .filter(sabor => sabor[1] >= 30)

    // console.log(saboresEstrella)
    return `📊 REPORTE DE VENTAS DEL DÍA
Total vendidas: ${totalventas} empanadas
Sabores estrella (30 o más):
${saboresEstrella.map(([nombre, cantidad]) => `- ${nombre}: ${cantidad}`).join(`\n`)}`
}

// console.log(generarReporte(ventasHoy))

const pedidos = [
    { cliente: "Ana", producto: "Empanada Carne" },
    { cliente: "Luis", producto: "Empanada Pollo" },
    { cliente: "Ana", producto: "Malta" },
    { cliente: "Marta", producto: "Empanada Queso" },
    { cliente: "Ana", producto: "Empanada Queso" },
    { cliente: "Luis", producto: "Café" }
];

function analizarPedidos(listaPedidos) {
    const pedidosFiltrados = [...new Set(listaPedidos.map(cliente => cliente.cliente))]
    const contador = new Map()

    listaPedidos.forEach(pedido => {
        if (contador.has(pedido.cliente)) {
            contador.set(pedido.cliente, contador.get(pedido.cliente) + 1)
        } else {
            contador.set(pedido.cliente, 1)
        }
    })
    // console.log(...contador)

    return `👥 Clientes únicos hoy ${pedidosFiltrados.length}: [${pedidosFiltrados.map(a => `${`"`}${a}${`"`}`).join(`, `)}]
${[...contador].map(([cliente, cantidad]) => `- ${cliente}: ${cantidad} pedido(s)`).join(`\n`)}`
}

console.log(analizarPedidos(pedidos))