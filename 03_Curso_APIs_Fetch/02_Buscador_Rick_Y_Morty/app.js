const galeria = document.querySelector(`.galeria`)
const btn_buscas = document.querySelector(`#btn-buscas`)
const buscador = document.querySelector(`#buscador`)

const api = `https://rickandmortyapi.com/api/character`

async function newUsers(link) {
    try {
        const response = await fetch(link)
        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`)

        const resolve = await response.json()
        return resolve
    } catch (error) {
        console.log(`Hubo un error en la ejecusion: ${error.message}`)
    }
}

// console.log( newUsers(api), `chequeo`)
// const datos = newUsers(api)
// console.log(datos, `loco`)

function pintarGaleria(arry) {
    galeria.textContent = ``



    arry.forEach(element => {
        const article = document.createElement(`article`)
        const div = document.createElement(`div`)

        const img = document.createElement(`img`)
        const pEiquetaNombre = document.createElement(`p`)
        const Nombre = document.createElement(`p`)
        const pEiquetaEspecie = document.createElement(`p`)
        const especie = document.createElement(`p`)
        const pEiquetaEstado = document.createElement(`p`)
        const estado = document.createElement(`p`)
        const status = element.status


        article.append(img, div)
        div.append(pEiquetaNombre, Nombre, pEiquetaEspecie, especie, pEiquetaEstado, estado)
        galeria.append(article)


        img.classList.add(`image`)
        img.src = `${element.image}`

        pEiquetaNombre.classList.add(`etiqueta`)
        pEiquetaNombre.textContent = `nombre`
        pEiquetaEstado.classList.add(`etiqueta`)
        pEiquetaEstado.textContent = `estado`
        pEiquetaEspecie.classList.add(`etiqueta`)
        pEiquetaEspecie.textContent = `especie`

        Nombre.classList.add(`contenido`)
        Nombre.textContent = `${element.name}`
        especie.classList.add(`contenido`)
        especie.textContent = `${element.species}`
        estado.classList.add(`contenido`)
        estado.textContent = status

        if (status === `Alive`) {
            article.classList.add(`alive`)
        } else if (status === `Dead`) {
            article.classList.add(`dead`)
        }
    });
}



async function inicio() {
    const datos = await newUsers(api)
    if (datos) {
        pintarGaleria(datos.results)
    }
}
async function filtrar() {
    const datos = await newUsers(api)
    if (datos) {
        console.log(datos.results)

        const nombreABuscar = buscador.value.toLowerCase()
        const filtrarnombres = datos.results.filter(elemento => {
            const { name, status, species } = elemento
            return name.toLowerCase().includes(nombreABuscar) || status.toLowerCase().includes(nombreABuscar) || species.toLowerCase().includes(nombreABuscar)
            // return elemento.name.toLowerCase().includes(nombreABuscar)
        })
        if (filtrarnombres.length === 0) return galeria.textContent = `no se encontro la palabra solicitada`
        pintarGaleria(filtrarnombres)
    }
}

btn_buscas.addEventListener(`click`, () => {
    if (buscador.value === ``) return galeria.textContent = `no se a escrito nada en el buscador.`
    filtrar()
})

buscador.addEventListener(`keydown`, (e) => {
    if (e.key === `Enter`) {
        filtrar()
    }
})

inicio()
