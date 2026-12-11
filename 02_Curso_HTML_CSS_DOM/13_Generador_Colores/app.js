const color = document.querySelector(`#color`)
const generar = document.querySelector(`#generar`)
const copiar = document.querySelector(`#copiar`)

// cambios de fondo
const fondo = document.querySelector(`#fondo`)
const contenedor = document.querySelector(`.contenedor`)


function randomColor() {
    const red = Math.floor(Math.random() * 256)
    const green = Math.floor(Math.random() * 256)
    const blue = Math.floor(Math.random() * 256)

    return `rgb(${red},${green},${blue})`
}

generar.addEventListener(`click`, () => {
    const newColor = randomColor()
    fondo.style.background = newColor
    contenedor.style.background = newColor
    color.textContent = newColor

})

copiar.addEventListener(`click`, async () => {
    await navigator.clipboard.writeText(color.textContent)
    copiar.textContent = `✅ ¡Copiado!`


setTimeout(() => {
    copiar.textContent = `copiar texto`
}, 2000);
})

generar.click()