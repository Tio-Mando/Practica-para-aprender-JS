// ==============================================================
// 05_LocalStorage_Notas/app.js
// ==============================================================

// localStorage es el disco duro del navegador (sobrevive a F5).
// Solo guarda texto, así que para guardar arrays usamos:
//   - Guardar: localStorage.setItem('notas', JSON.stringify(notas))
//   - Leer:    JSON.parse(localStorage.getItem('notas')) || []
//   - Borrar:  localStorage.removeItem('notas')
let notas = JSON.parse(localStorage.getItem(`notas`)) || []


const notaInput = document.querySelector(`#notaInput`)
const listaNotas = document.querySelector(`#listaNotas`)
const guardarBtn = document.querySelector(`#guardarBtn`)
const borrarTodoBtn = document.querySelector(`#borrarTodoBtn`)


function dibujarNotas() {
    // con esto se limpia las li de la UL
    listaNotas.innerHTML = ``
    
    // recorre el localStorage para usarlo como base de datos
    notas.forEach(element => {
        const newLi = document.createElement(`li`)
        newLi.textContent = element
        listaNotas.appendChild(newLi)

        // listaNotas.innerHTML = `<li>${element}</li>`
    });
}



// escuchar al boton
guardarBtn.addEventListener(`click`, () => {
    const validacion = notaInput.value.trim()
    if ( validacion.trim() === ``) return

    notas.push(validacion)

    localStorage.setItem(`notas`, JSON.stringify(notas))

    dibujarNotas()

    notaInput.value = ``
    notaInput.focus() 
})

notaInput.addEventListener(`keydown`, (e) => {
    if(e.key === `Enter`) guardarBtn.click()
})


//borrarTodo
borrarTodoBtn.addEventListener(`click`, () => {
    notas = []
    localStorage.removeItem(`notas`)
    dibujarNotas()
    notaInput.focus() 
})


dibujarNotas()