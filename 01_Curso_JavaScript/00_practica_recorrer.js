const carrito = [
    { nombre: "Teclado", precio: 50 },
    { nombre: "Mouse", precio: 25 },
    { nombre: "Monitor", precio: 200 },
    { nombre: "Cable USB", precio: 10 }
];

var productos = carrito.filter(e => e.precio > 30)
    .map(e => e.nombre)

var totalPrice = carrito.reduce((a, b) => {
    return a + b.precio
}, 0)

console.log(`los productos que cuestan mas de 30 son: ${productos.join(", ")}`, productos)
console.log(`el total del costo del carrito es: `, totalPrice)





// const empleados = [
//     { nombre: "Ana", departamento: "Ventas", salario: 1200 },
//     { nombre: "Carlos", departamento: "IT", salario: 2500 },
//     { nombre: "Lucia", departamento: "IT", salario: 3000 },
//     { nombre: "Marcos", departamento: "Ventas", salario: 950 },
//     { nombre: "Sofia", departamento: "Marketing", salario: 1500 }
// ];



// let ITEmpleados = empleados.filter(({ departamento }) => departamento === `IT`)
//     .map(({ nombre }) => nombre)

// const salarioTotal = empleados.reduce((a, { salario }) => a + salario, 0)

// console.log(ITEmpleados)
// console.log(salarioTotal)

// console.log(`Empleados de IT: ${ITEmpleados.join(`, `)}`)

// console.log(`Gasto total en salarios: ${salarioTotal}`)