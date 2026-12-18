const dar_titulo = document.querySelector(`.dar-titulo`)
const espacio_tareas = document.querySelector(`.espacio-tareas`)
const menu = document.querySelector("#menuContextual")
const btnEliminar = document.querySelector("#btnEliminar")

// CORRECTO: Esta variable vive afuera para guardar solo el ID de la última tarjeta
// donde hiciste clic derecho, sin tener que crear un listener nuevo cada vez.
let idBorrar = null


const api = `http://localhost:3000/tareas`

async function agregar() {
    const datosAEnviar = dar_titulo.value.trim()
    if (!datosAEnviar) return
    try {
        const promise = await fetch(api, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ tarea: datosAEnviar })
        })

        if (!promise.ok) throw new Error(`Error Http: ${promise.status}`)

        const resolve = await promise.json()
        console.log(resolve)
    } catch (error) {
        console.log(`sucedio un error en la peticionF, ${error.message}`)
    }

}

dar_titulo.addEventListener(`keydown`, async (e) => {
    if (e.key === `Enter`) {
        e.preventDefault()
        await agregar()
        dar_titulo.value = ``
        await inicio()
        dar_titulo.focus()
    }
})


async function tareas(api) {

    try {
        const promise = await fetch(api)
        if (!promise.ok) throw new Error(`Error Http: ${promise.status}`)

        const response = await promise.json()
        console.log(response)

        return response

    } catch (error) {
        console.log(`Error en la peticion`)
    }
}

function pintarTareas(listaTareas) {
    espacio_tareas.textContent = ``

    listaTareas.forEach(element => {

        const id = element.id
        const li = document.createElement(`li`)
        li.classList.add(`tarjeta`)
        if (element.estatus === `Terminada`) {
            li.classList.add(`terminadaFondo`)
        }
        const div = document.createElement(`div`)
        const etiqueta = document.createElement(`p`)
        etiqueta.classList.add(`etiqueta`)


        if (element.estatus === `Por hacer`) {
            etiqueta.classList.add(`porHacer`)
        } else {
            etiqueta.classList.add(`terminada`)
        }
        etiqueta.textContent = element.estatus
        const titulos = document.createElement(`p`)
        titulos.classList.add(`contenido`)
        titulos.textContent = element.tarea

        const label = document.createElement(`label`)
        label.id = `check`
        const input = document.createElement(`input`)
        input.classList.add(`toggle-aprobado`)
        input.type = `checkbox`

        if (element.estatus === `Terminada`) {
            input.checked = true
        }


        input.addEventListener(`click`, async () => {
            if (input.checked === false) {


                etiqueta.textContent = `Por hacer`
                etiqueta.classList.remove(`terminada`)
                etiqueta.classList.add(`porHacer`)
                li.classList.remove(`terminadaFondo`)
                try {
                    const promise = await fetch(`${api}/${id}`, {
                        method: "PATCH",
                        headers: { "content-type": "application/json" },
                        body: JSON.stringify({
                            id: `${id}`,
                            tarea: `${element.tarea}`,
                            estatus: "Por hacer"
                        })

                    })
                    if (!promise.ok) throw new Error(`ERROR Http: ${promise.status}`)
                    const resolve = await promise.json()
                    console.log(resolve)
                } catch (error) {
                    console.log(`ha ocurrido un error: ${error.message}`)
                }
            } else {

                try {
                    const promise = await fetch(`${api}/${id}`, {
                        method: "PATCH",
                        headers: { "content-type": "application/json" },
                        body: JSON.stringify({
                            id: `${id}`,
                            tarea: `${element.tarea}`,
                            estatus: "Terminada"
                        })

                    })
                    if (!promise.ok) throw new Error(`ERROR Http: ${promise.status}`)
                    const resolve = await promise.json()
                    console.log(resolve)
                } catch (error) {
                    console.log(`ha ocurrido un error: ${error.message}`)
                }


                etiqueta.textContent = `terminada`
                etiqueta.classList.remove(`porHacer`)
                etiqueta.classList.add(`terminada`)
                li.classList.toggle(`terminadaFondo`)
            }


        })

        li.addEventListener("contextmenu", (e) => {
            e.preventDefault()

            // CORRECTO: Aquí adentro solo guardamos el ID y mostramos el menú en la posición del mouse.
            idBorrar = id

            menu.style.left = `${e.clientX}px`
            menu.style.top = `${e.clientY}px`
            menu.classList.add("activo")

            // INCORRECTO (no debe ir aquí adentro):
            // Si pones addEventListener dentro de otro evento (contextmenu), cada clic derecho
            // va apilando un listener nuevo encima. Si abres el menú en 2 tareas distintas,
            // al darle a Eliminar se ejecutarán todos los listeners acumulados y borrará varias tareas.
            /*
            document.addEventListener("click", (e) => {
                e.preventDefault()
                menu.classList.remove("activo")
            })

            btnEliminar.addEventListener(`click`, async () => {
                try {
                    const promise = await fetch(`${api}/${id}`, {
                        method: "DELETE"
                    })
                    if (!promise.ok) throw new Error(`ERROR Http: ${promise.status}`)
                    const resolve = await promise.json()
                    console.log(resolve)
                    inicio()
                } catch (error) {

                }
            })
            */
        })

        div.append(etiqueta, titulos)
        label.append(input)
        li.append(div, label)

        espacio_tareas.append(li)


    });

}


async function inicio() {
    const datos = await tareas(api)
    if (datos) {
        pintarTareas(datos)

    }
}




// CORRECTO: Estos listeners van AFUERA, en el nivel principal, para registrarse UNA SOLA VEZ.
// Así siempre usan el valor actual de idBorrar sin acumular listeners repetidos.
document.addEventListener("click", () => {
    menu.classList.remove("activo")
})

btnEliminar.addEventListener("click", async () => {
    if (!idBorrar) return
    try {
        const promise = await fetch(`${api}/${idBorrar}`, {
            method: "DELETE"
        })
        if (!promise.ok) throw new Error(`ERROR Http: ${promise.status}`)
        const resolve = await promise.json()
        console.log(resolve)
        menu.classList.remove("activo")
        idBorrar = null
        await inicio()
    } catch (error) {
        console.log(`Error al eliminar: ${error.message}`)
    }
})

document.addEventListener("contextmenu", (e) => {
    e.preventDefault()
    if (!e.target.closest(".tarjeta")) {
        menu.classList.remove("activo")
    }
})
inicio()