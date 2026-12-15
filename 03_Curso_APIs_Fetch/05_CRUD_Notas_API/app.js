

const publicaciones = document.querySelector(`#publicaciones`)
const formulario = document.querySelector(`#formulario`)
const titulo = document.querySelector(`#titulo`)
const contenido = document.querySelector(`#contenido`)

let local = JSON.parse(localStorage.getItem(`local`)) || []


async function datos() {
    try {
        const promise = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=10`)
        if (!promise.ok) throw new Error(`Erro HTTP: ${promise.status}`)

        const resolve = await promise.json()

        console.log(resolve)
        return resolve

    } catch (error) {
        console.log(`hubo un error: ${error.message}`)
    }
}


function pintar(datos) {
    publicaciones.textContent = ``

    datos.forEach(element => {
        const article = document.createElement(`article`)
        article.classList.add(`acticulo`)
        const div = document.createElement(`div`)
        div.classList.add(`btns`)
        const tiutlo = document.createElement(`p`)
        tiutlo.classList.add(`tituloPost`)
        const contenidoPost = document.createElement(`p`)
        contenidoPost.classList.add(`contenidoPost`)
        const Editar = document.createElement(`button`)
        Editar.classList.add(`btn`)
        Editar.textContent = `Editar`
        const Eliminar = document.createElement(`button`)
        Eliminar.classList.add(`btn`)
        Eliminar.textContent = `Eliminar`


        tiutlo.textContent = element.title
        contenidoPost.textContent = element.body

        div.append(
            Editar,
            Eliminar
        )
        article.append(
            tiutlo,
            contenidoPost,
            div
        )

        publicaciones.append(article)




        Editar.addEventListener(`click`, async () => {
            // const idTemporal = element.id
            // const tituloTemporal = element.title

            const newTitutlo = prompt(`cambio de titulo`)
            if (!newTitutlo || !newTitutlo.trim()) return
            tiutlo.textContent = newTitutlo
            element.title = newTitutlo
            localStorage.setItem(`local`, JSON.stringify(local))


            const newChange = await fetch(`https://jsonplaceholder.typicode.com/posts/${element.id}`, {
                method: "PATCH",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({
                    title: newTitutlo
                }

                )
            })

            const newResolve = await newChange.json()
            console.log(newResolve)
        })

        Eliminar.addEventListener(`click`, async () => {
            const borrar = await fetch(`https://jsonplaceholder.typicode.com/posts/${element.id}`,
                {
                    method: "DELETE"
                }
            )
            if (!borrar.ok) throw new Error(`Error HTTP: ${borrar.status}`)
            const resolve = await borrar.json()
            // console.log(local, `1`)

            local = local.filter(e => (e.id !== element.id))
            localStorage.setItem(`local`, JSON.stringify(local))
            // console.log(local)
            inicio()
            
        })
    });

}

formulario.addEventListener(`submit`, async (e) => {
    e.preventDefault()

    const post = {
        title: titulo.value,
        body: contenido.value,
        userId: 1
    }


    const promise = await fetch(`https://jsonplaceholder.typicode.com/posts`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(post)

    })
    const nuevoPost = await promise.json()


    local.unshift(nuevoPost)
    localStorage.setItem(`local`, JSON.stringify(local))
    pintar(local)

    formulario.reset()
})



async function inicio() {

    if (local.length === 0) {
        local = await datos()
        localStorage.setItem(`local`, JSON.stringify(local))
    }

    // console.log(local)
    if (local) {
        pintar(local)
    }
}




inicio()