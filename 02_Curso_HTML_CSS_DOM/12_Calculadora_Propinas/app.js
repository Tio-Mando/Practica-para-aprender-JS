const cuenta = document.querySelector('#cuenta')
const personas = document.querySelector('#personas')

// array con los 3 botones
const botones = document.querySelectorAll('.data-porcentaje')

const propina = document.querySelector(`#propina`)
const total = document.querySelector(`#Total`)
const totalPorPersona = document.querySelector(`#TotalPorPersona`)
var porcentajeActual = 10
// console.log(TotalPorPersona)


function calcular() {
    const monto = cuenta.value
    const comensales = personas.value
    if (Number(monto) < 1 || Number(comensales) <= 0) {
        propina.textContent = '$0.00';
        total.textContent = '$0.00';
        totalPorPersona.textContent = '$0.00';
        return;
    }

    const calculoPropina = ((Number(porcentajeActual) / 100)) * monto
    const totalAPagar = calculoPropina + Number(monto)
    const costoPorPersona = totalAPagar / Number(comensales)


    propina.textContent = `$${calculoPropina.toFixed(2)}`
    total.textContent = `$${totalAPagar.toFixed(2)}`
    totalPorPersona.textContent = `${costoPorPersona.toFixed(2)}`
}

cuenta.addEventListener(`input`, () => {
    calcular()
})
personas.addEventListener(`input`, () => {
    calcular()
})

botones.forEach(btn => {
    btn.addEventListener(`click`, () => {
        botones.forEach(b => b.classList.remove(`active`))
        btn.classList.add(`active`)
        // btn.style.background = `#000`
        porcentajeActual = Number(btn.dataset.porcentaje)



        calcular()
    })
})

