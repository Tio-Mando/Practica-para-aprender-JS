let offset = 0
let api = `https://pokeapi.co/api/v2/pokemon?limit=20&offset=0`
// let apiNombre = `https://pokeapi.co/api/v2/pokemon/${nombre}`



const coloresTipo = {
    normal: "#A8A77A",
    fire: "#EE8130",
    water: "#6390F0",
    electric: "#F7D02C",
    grass: "#7AC74C",
    ice: "#96D9D6",
    fighting: "#C22E28",
    poison: "#A33EA1",
    ground: "#E2BF65",
    flying: "#A98FF3",
    psychic: "#F95587",
    bug: "#A6B91A",
    rock: "#B6A136",
    ghost: "#735797",
    dragon: "#6F35FC",
    dark: "#705746",
    steel: "#B7B7CE",
    fairy: "#D685AD"
}

const busqueda = document.querySelector(`#busqueda`)
const buscar = document.querySelector(`#buscar`)
const todos = document.querySelector(`#todos`)
const Anterior = document.querySelector(`#Anterior`)
Anterior.disabled = true
const Siguiente = document.querySelector(`#Siguiente`)
const galeria = document.querySelector(`#galeria`)

Siguiente.addEventListener(`click`, () => {
    offset += 20
    api = `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`
    inicio(api)
    Anterior.disabled = false
})


Anterior.addEventListener(`click`, () => {
    if (offset > 0) {
        console.log(offset)
        offset -= 20
        api = `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`
        inicio(api)
        if (offset === 0) Anterior.disabled = true
    }
})


async function datos(link) {
    try {
        const promise = await fetch(link)
        if (!promise.ok) throw new Error(`Error HTTP: ${promise.status}`)

        const resolve = await promise.json()

        const promesas = resolve.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url)
            return await res.json()
        })

        const detalles = await Promise.all(promesas)

        // resolve.results.forEach((element, idx) => {
        //     element.url = detalles.results[idx]
        // })
        // console.log(detalles[0])
        // console.log(resolve)
        return detalles
    } catch (error) {
        console.log(`hubo un error en la socitud: ${error.message}`)
    }
}

function pintarGaleria(arryDatos) {
    galeria.textContent = ``

    arryDatos.forEach(element => {
        const article = document.createElement(`article`)

        const img = document.createElement(`img`)
        img.classList.add(`imagen`)
        img.src = element.sprites.other.home.front_default

        const ENumero = document.createElement(`p`)
        ENumero.classList.add(`etiqueta`)
        ENumero.textContent = `Numero`
        const Numero = document.createElement(`p`)
        Numero.textContent = element.order

        const ENombre = document.createElement(`p`)
        ENombre.classList.add(`etiqueta`)
        ENombre.textContent = `Nombre`
        const Nombre = document.createElement(`p`)
        Nombre.textContent = element.name

        const ETipo = document.createElement(`p`)
        ETipo.classList.add(`etiqueta`)
        ETipo.textContent = `Tipo`
        const Tipo = document.createElement(`p`)
        Tipo.textContent = element.types.map(e => (e.type.name)).join(`, `)

        galeria.append(article)
        article.append(img, ENumero, Numero, ENombre, Nombre, ETipo, Tipo)

        const color1 = coloresTipo[element.types[0].type.name]
        const color2 = coloresTipo[element.types[1]?.type.name] || color1
        article.style.background = `linear-gradient(135deg, ${color1}, ${color2})`
    });
}

// datos(api)

async function inicio(api) {

    const newDatos = await datos(api)
    if (newDatos) pintarGaleria(newDatos)

}
async function iniciUnico(nombre) {
    const newDatos = await unico(nombre)
    if (newDatos) pintarGaleria([newDatos])
}

async function unico(nombre) {
    try {
        const promise = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
        if (!promise.ok) throw new Error(`Error HTTP: ${promise.status}`)
        const resolve = await promise.json()
        return resolve
    } catch (error) {
        console.log(`Error de la funcion ${error.message}`)
        galeria.textContent = `NO SE ENCONTRO AL POKEMON`
    }
}

buscar.addEventListener(`click`, () => {
    const valor = busqueda.value.trim().toLowerCase()
    if (!valor) return
    galeria.textContent = `CARGANDO....`
    iniciUnico(valor)
})

todos.addEventListener(`click`, () => {
    offset = 0
    Anterior.disabled = true
    api = `https://pokeapi.co/api/v2/pokemon?limit=20&offset=0`
    galeria.textContent = `CARGANDO....`
    inicio(api)
})

inicio(api)