// ==============================================================
// 03_Lista_De_Tareas/app.js
// ==============================================================

// Nuevas herramientas del DOM:
// 1. document.createElement('li') -> Fabrica una etiqueta <li> nueva en memoria.
// 2. lista.appendChild(nuevoLi)   -> La mete adentro del <ul> en pantalla.
const tareaInput = document.querySelector(`#tareaInput`)
const listaDeTareas = document.querySelector(`#listaTareas`)
const btn = document.querySelector(`#agregarBtn`)



tareaInput.addEventListener(`keydown`, (e) => {
    if (e.key === `Enter`) btn.click()
})

btn.addEventListener(`click`, () => {
    var chequeo = tareaInput.value.trim()
    if (chequeo === ``) return

    const newLi = document.createElement(`li`)
    newLi.textContent = chequeo
    listaDeTareas.appendChild(newLi)
    newLi.addEventListener(`click`, () => newLi.classList.toggle(`completada`))
    newLi.addEventListener(`dblclick`, () => newLi.remove())


    tareaInput.value = ``
    tareaInput.focus()
})






// console.log(tareaInput)
// console.log(btn)
// console.log(listaDeTareas)