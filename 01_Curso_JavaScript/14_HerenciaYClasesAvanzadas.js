// ==============================================================
// 14_HerenciaYClasesAvanzadas.js
// ==============================================================

// --- HERENCIA EN CLASES (extends y super) ---
// En lugar de copiar y pegar el código de una clase a otra,
// una clase hija puede HEREDAR todo de una clase padre:
//   - extends NombrePadre -> Hereda sus propiedades y métodos.
//   - super(...)          -> Llama al constructor del padre.


// ==============================================================
// RETO 1: Sistema de Nómina (Empleado -> Vendedor)
// ==============================================================
// 1. Crea la clase padre Empleado(nombre, salarioBase)
//    con calcularPago() y presentarse().
// 2. Crea la clase hija Vendedor extends Empleado(nombre, salarioBase, comision)
//    que sume la comisión en calcularPago().

class Empleado {
    constructor(nombre, salarioBase = 200) {
        this.nombre = nombre
        this.salarioBase = salarioBase
    }


    calcularPagos() {
        return this.salarioBase
    }

    presentarse() {
        return `Empleado: ${this.nombre} | salario: $${this.calcularPagos()}`
    }
}


class Vendedor extends Empleado {
    constructor(nombre, salarioBase, comision) {
        super(nombre, salarioBase)
        this.comision = comision
    }
    calcularPagos() {
        return this.salarioBase + this.comision
    }
}


const carlos = new Empleado(`carlos`, 500)
const raul = new Vendedor(`raul`, 600, 200)


// console.log(carlos)
// console.log(carlos.calcularPagos())
// console.log(carlos.presentarse())
// console.log(raul)
// console.log(raul.calcularPagos())
// console.log(raul.presentarse())


class BilleteraSegura {
    #saldo
    constructor(dueno, saldoInicial) {
        this.dueno = dueno
        this.#saldo = saldoInicial
    }

    verSaldo() {
        return `🔒 Saldo de ${this.dueno}: $${this.#saldo}`
    }

    agregarFondos(monto) {
        if (monto <= 0) throw new Error(`el montod debe ser mayor a 0`)

        this.#saldo += monto
        return this.#saldo
    }
}


const cuentaArmando = new BilleteraSegura(`armando`, 500)

console.log(cuentaArmando)
console.log(cuentaArmando.agregarFondos(500))
console.log(cuentaArmando.verSaldo())
console.log(cuentaArmando.#saldo);