// ==============================================================
// 06_Control_De_Gastos/app.js
// ==============================================================

// const { jsx } = require("react/jsx-runtime")

// Hoy integras TODO:
// 1. Array de objetos: { id: 1, descripcion, monto }
// 2. localStorage (guardar y leer)
// 3. .reduce() para calcular el total en tiempo real
// 4. .filter() para borrar un gasto individual por su id
var gastos = JSON.parse(localStorage.getItem(`gastos`)) || []


const total = document.querySelector(`#total`)
const descInput = document.querySelector(`#descInput`)
const montoInput = document.querySelector(`#montoInput`)
const agregarBtn = document.querySelector(`#agregarBtn`)
const listaGastos = document.querySelector(`#listaGastos`)


function dibujar() {
    // vaciar espacio
    listaGastos.innerHTML = ``

    console.log(gastos)

    // guardar datos de memeoria

        const gastosTotales = gastos.reduce((acc, monto) => {
            return acc + parseInt(monto.monto)
        }, 0).toFixed(2)

        total.innerHTML = `$${gastosTotales}`



    // crear gastos en pantalla
    gastos.forEach((e) => {
        const newGasto = document.createElement(`li`)
        newGasto.innerHTML = `
        <span>
        <p>${e.descripcion}</p>
        <p>${e.monto}</p>
        </span>
        <button class="btn-borrar">❌</button>`
        listaGastos.appendChild(newGasto)

        const btnBorrar = newGasto.querySelector(`.btn-borrar`)

        btnBorrar.addEventListener(`click`, () => {
            gastos = gastos.filter(g => g.id !== e.id)
            console.log(gastos)
            localStorage.setItem(`gastos`, JSON.stringify(gastos))
            dibujar()
        })
    })

}

montoInput.addEventListener(`keydown`, (e) => {
    if(e.key === `Enter`) agregarBtn.click()
})

// modificar btn para crear gastos
agregarBtn.addEventListener(`click`, () => {
    const validacionDescripcion = descInput.value.trim()
    const validacionMonto = montoInput.value.trim()
    //limpiar
    descInput.value = ``
    montoInput.value = ``
6

    if (validacionDescripcion === `` || validacionMonto === ``) return

    const data = {
        id: gastos.length + 1,
        descripcion: validacionDescripcion,
        monto: Number(validacionMonto)
    }

    gastos.push(data)
    console.log(gastos)
    localStorage.setItem(`gastos`, JSON.stringify(gastos))
    console.log(gastos)
    dibujar()

    descInput.focus()
})


dibujar()