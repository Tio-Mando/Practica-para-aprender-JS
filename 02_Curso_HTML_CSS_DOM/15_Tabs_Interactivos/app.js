const boton = document.querySelectorAll(`.boton`)
const seccion = document.querySelectorAll(`.seccion`)

// console.log(seccion)
// console.log(boton)

boton.forEach(element => {
    element.addEventListener(`click`, () => {
        boton.forEach(element => {
            element.classList.remove(`activo`)
        })
        element.classList.add(`activo`)
        const cambioSeccion = element.dataset.tap



        // console.log(element.dataset.contenido === cambioSeccion)
        seccion.forEach(a => {
            a.classList.remove(`activo`)
            if (cambioSeccion === a.dataset.contenido) {
                // console.log(cambioSeccion === a.dataset.contenido)
                a.classList.add(`activo`)
       
            }
        })
        // console.log(cambioSeccion)
        // console.log(e.dataset.contenido)

    })
});