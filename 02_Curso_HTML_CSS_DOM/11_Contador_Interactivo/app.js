const contador = document.querySelector(`#contador`)
const btnMas = document.querySelector(`#mas`)
const btnreset = document.querySelector(`#reset`)
const btnMenos = document.querySelector(`#menos`)
const body = document.querySelector(`body`)

console.log(body)

btnMas.addEventListener(`click`, () => {
    var valor = Number(contador.textContent)
    valor++
    contador.innerHTML = valor

    if (valor > 0) {
        contador.style.color = "rgb(27, 146, 76)";
        body.style.background = `rgb(${valor + 27},${valor + 146} , ${valor + 76})`;
    } else if (valor === 0) (
        body.style.background = `rgb(236, 236, 236)`
    )
})

btnreset.addEventListener(`click`, () => {
    contador.innerHTML = 0
    contador.style.color = "#7c7c7c"
    body.style.background = `rgb(236, 236, 236)`
})

btnMenos.addEventListener(`click`, () => {
    var valor = Number(contador.textContent)
    valor--
    contador.innerHTML = valor

    if (valor < 0) {
        contador.style.color = "rgb(227, 127, 65)";
        body.style.background = `rgb(${valor + 227},${valor + 127} , ${valor + 65})`;
    } else if (valor === 0) (
        body.style.background = `rgb(236, 236, 236)`
    )
})