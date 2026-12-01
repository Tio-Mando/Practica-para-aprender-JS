// ==============================================================
// 16_DOM_Web/app.js
// ==============================================================

// El DOM (Document Object Model) es el puente entre HTML y JavaScript.
// Con `document.querySelector('#id')` atrapamos cualquier etiqueta del HTML.
const boton = document.querySelector(`#saludarBtn`)
boton.addEventListener(`click`, () => {
    const titulo = document.querySelector(`#titulo`)
    const nombreImput = document.querySelector(`#nombreInput`)

    var texto = nombreImput.value

    if (texto.length === 0) return titulo.textContent = "Por favor, escribe tu nombre"
    else titulo.textContent = `¡Hola, ${texto}! Bienvenido a la web`
    console.log(texto)

})
