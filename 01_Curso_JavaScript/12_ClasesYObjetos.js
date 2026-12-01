// ==============================================================
// 12_ClasesYObjetos.js
// ==============================================================

// --- DE CONSUMIR CLASES A CREARLAS ---
// Ayer usaste clases creadas por otros: new HabitTracker(), new Map(), new Set().
// Hoy vas a aprender a fabricar tus propios moldes con:
//   - class
//   - constructor()
//   - this
//   - métodos

// ==============================================================
// RETO 1: Tu propia clase CuentaBancaria
// ==============================================================
// Crea la clase CuentaBancaria cumpliendo los requerimientos
// y pruébala creando dos cuentas independientes al final.


class CuentaBancaria {
    constructor(titular, saldoInicial = 0) {
        this.titular = titular
        this.saldo = saldoInicial
        this.historial = []

    }
    depositar(monto) {
        if (monto <= 0) throw new Error(`El monto a depositar debe ser mayor a 0`)
        this.saldo += monto

        this.historial.push({
            tipo: `deposito`,
            monto: `+${monto}`
        })

        return `💰 Depósito de $${monto} para ${this.titular}. Nuevo saldo: $${this.saldo}`
    }

    retirar(monto) {
        if (monto > this.saldo) throw new Error(`El monto a retirar es mayor a tu saldo`)
        if (monto <= 0) throw new Error(`El monto a retirar debe ser mayor a 0`)

        this.saldo -= monto

        this.historial.push({
            tipo: `retiro`,
            monto: `-${monto}`
        })
        return `💸 Retiro de ${monto} para ${this.titular}. Saldo restante: $${this.saldo}`
    }

    verEstado() {
        return `🏦 Titular: ${this.titular} | Saldo actual: $${this.saldo}`
    }
    verHistorial() {
        return `📜 Historial de ${this.titular}:
${this.historial.map((h, idx) => `${idx + 1}, ${h.tipo}: ${h.monto} `).join(`\n`)}`
    }



    transferir(monto, cuentaDestino) {
        if (!cuentaDestino) throw new Error(`la cuenta destino no existe`)

        this.retirar(monto)
        cuentaDestino.depositar(monto)


        this.historial.push({
            tipo: `transferencia`,
            enviadoA: `${cuentaDestino.titular}`,
            monto: `-${monto}`
        })
        return `🔁 Transferencia de $${monto} enviada de ${this.titular} hacia ${cuentaDestino.titular}.
🏦 Titular: ${this.titular} | Saldo actual: $${this.saldo}
🏦 Titular: ${cuentaDestino.titular} | Saldo actual: $${cuentaDestino.saldo}`
    }
}






const cuentaArmando = new CuentaBancaria(`Armando Graterol`, 500)
const cuenta2 = new CuentaBancaria("Carlos", 50);

console.log(cuentaArmando)
console.log(cuentaArmando.depositar(300))
console.log(cuentaArmando.retirar(30))

console.log(cuentaArmando.verEstado())
console.log(cuenta2.verEstado())
console.log(`*************************************`)
console.log(cuentaArmando.transferir(500, cuenta2))
console.log(`*************************************`)
console.log(cuentaArmando.verHistorial())