const buscador = document.querySelector(`#buscador`)
const conteo = document.querySelector(`#conteo`)
const listaProdutos = document.querySelector(`#lista`)


const arryLista = [
    {
        nombre: `camisa`,
        precio: 22,
        categoria: `ropa`
    },
    {
        nombre: `media`,
        precio: 2,
        categoria: `ropa`
    },
    {
        nombre: `pantalon`,
        precio: 22,
        categoria: `ropa`
    },
    {
        nombre: `corbata`,
        precio: 7,
        categoria: `ropa`
    },
    {
        nombre: `zapato`,
        precio: 22,
        categoria: `ropa`
    },
    {
        nombre: `boxer`,
        precio: 22,
        categoria: `ropa`
    }
]



function mostrarProductos(lista) {
    listaProdutos.textContent = ``

    if (lista.length === 0) return conteo.textContent = `😕 No se encontraron resultados`

    lista.forEach(element => {
        const nuevaLista = document.createElement(`li`)
        nuevaLista.classList.add(`caja-lista`)
        const contenedor = document.createElement(`div`)
        contenedor.classList.add(`contenedor-producto`)

        const nombreProducto = document.createElement(`p`)
        nombreProducto.textContent = `${element.nombre}`

        const precioProducto = document.createElement(`p`)
        precioProducto.classList.add(`caja-precio`)
        precioProducto.textContent = `$${element.precio}`

        const cateogriaProducto = document.createElement(`p`)
        cateogriaProducto.textContent = `${element.categoria}`
        contenedor.appendChild(cateogriaProducto)
        contenedor.appendChild(nombreProducto)

        nuevaLista.appendChild(contenedor)
        nuevaLista.appendChild(precioProducto)

        listaProdutos.appendChild(nuevaLista)

        console.log(nuevaLista)
    });

}



buscador.addEventListener(`input`, () => {
    const texto = buscador.value.trim().toLowerCase()

    // const contenido = []
    // arryLista.filter(obj => {
    //     contenido.push(...Object.values(obj))
    // })

    // console.log(contenido)

    const filtro = arryLista.filter(obj => {
        return obj.nombre.toLocaleLowerCase().includes(texto)
    })

    console.log(filtro)
    conteo.textContent = `Mostrando ${filtro.length} resultados`
    mostrarProductos(filtro)
})


mostrarProductos(arryLista)