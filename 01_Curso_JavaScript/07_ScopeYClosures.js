// let saludoGlobal = "Hola desde afuera";

// function probarAlcance() {
//     let secretoDeLaFuncion = "Nadie me ve desde afuera";
//     console.log(saludoGlobal); // ¿Puede ver lo de afuera?
// }

// probarAlcance();

// // ¿Qué pasará si intentamos ver el secreto desde aquí?
// // console.log(secretoDeLaFuncion);

// function crearContador() {
//     let contador = 0; // Esta variable está blindada/privada

//     return function() {
//         contador++; // Recuerda la variable 'contador'
//         return contador;
//     };
// }

// const miContador = crearContador();

// console.log(miContador()); // ¿Qué saldrá?
// console.log(miContador()); // ¿Y aquí?
// console.log(miContador()); // ¿Y aquí?


function crearBilletera(saldoInicial) {
    let saldo = saldoInicial; // Memoria privada que nadie puede alterar desde afuera

    return {
        verSaldo: function () {
            return `Saldo actual: $${saldo}`;
        },
        depositar: function (monto) {
            saldo += monto;
            return `Depositaste $${monto}. ${this.verSaldo()}`;
        },
        retirar: function (monto) {
            // RETO: Si el monto es mayor al saldo, devuelve "Fondos insuficientes"
            if (monto > saldo) return `Fondos insuficientes`
            // Si alcanza, réstalo y devuelve: `Retiraste $${monto}. Saldo actual: $${saldo}`
            else {
                saldo = saldo - monto
                return `Retiraste: $${monto}, Saldo actual: $${saldo}`
            }
        }
    };
}

const miBilletera = crearBilletera(100);

console.log(miBilletera.verSaldo());       // Saldo actual: $100
console.log(miBilletera.depositar(50));     // Depositaste $50...
console.log(miBilletera.retirar(30));      // ¿Qué debería salir?
console.log(miBilletera.retirar(200));     // ¿Qué debería salir?

miBilletera.saldo = 100000000; // Un hacker intenta meterse 100 millones

console.log(miBilletera.verSaldo()); // ¿Cuánto crees que dice?