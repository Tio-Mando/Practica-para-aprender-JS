
const productos = [
    {
        id: 1,
        nombre: "Camisa Oversize",
        precio: 25,
        categoria: "Ropa",
        emoji: "👕"
    },
    {
        id: 2,
        nombre: "Pantalón Cargo",
        precio: 40,
        categoria: "Ropa",
        emoji: "👖"
    },
    {
        id: 3,
        nombre: "Zapatos Urbanos",
        precio: 65,
        categoria: "Ropa",
        emoji: "👟"
    },
    {
        id: 4,
        nombre: "Audífonos Bluetooth",
        precio: 55,
        categoria: "Tegnologia",
        emoji: "🎧"
    },
    {
        id: 5,
        nombre: "Teclado Mecánico",
        precio: 80,
        categoria: "Tegnologia",
        emoji: "⌨️"
    },
    {
        id: 6,
        nombre: "Mouse Gamer",
        precio: 35,
        categoria: "Tegnologia",
        emoji: "🖱️"
    },
    {
        id: 7,
        nombre: "iPhone 15",
        precio: 899,
        categoria: "Celulares",
        emoji: "📱"
    },
    {
        id: 8,
        nombre: "Cargador Rápido",
        precio: 20,
        categoria: "Celulares",
        emoji: "🔌"
    }
]

let carrito = JSON.parse(localStorage.getItem(`carrito`)) || []

// captacion

// let conteoTotal = 0
let botones = document.querySelectorAll(`.boton`)
// console.log(botones)


const contador = document.querySelector(`#contador`)
const catalogo = document.querySelector(`#catalogo`)
const carritoLista = document.querySelector(`#carritoLista`)
const contador_producto = document.querySelector(`#contador-producto`)
const btn_vaciar = document.querySelector(`#btn-vaciar`)
const btn_pagar = document.querySelector(`#btn-pagar`)


const modalPagar = document.querySelector(`#modalPagar`)
const modalvaciar = document.querySelector(`#modalvaciar`)
const vaciar = document.querySelector(`#vaciar`)
const cancelar = document.querySelector(`#cancelar`)



function renderCatalogo(lista) {

    catalogo.textContent = ``
    //     {
    //     id: 1,
    //     nombre: "Camisa Oversize",
    //     precio: 25,
    //     categoria: "Ropa",
    //     emoji: "👕"
    // }

    lista.forEach(element => {
        const seccion = document.createElement(`article`)
        seccion.classList.add(`tarjeta-catalogo`)
        const id = element.id
        const img = document.createElement(`span`)
        const nombreProducto = document.createElement(`h1`)
        const precio = document.createElement(`p`)
        const categoria = document.createElement(`p`)
        const btn = document.createElement(`button`)
        btn.classList.add(`btn-producto`)


        img.textContent = element.emoji
        nombreProducto.textContent = element.nombre
        precio.textContent = `$${element.precio}`
        categoria.textContent = element.categoria

        seccion.append(img, categoria, nombreProducto, precio, btn)
        catalogo.append(seccion)


        btn.textContent = `Agregar`

        btn.addEventListener(`click`, () => {
            agregarAlCarrito(element)
        })
    });
}
function renderCarrito(lista) {
    carritoLista.textContent = ``

    // voy contra carrito
    lista.forEach((element, idx) => {
        const btnMas = document.createElement(`button`)
        btnMas.textContent = `+`
        btnMas.classList.add(`btn-carrito`)
        btnMas.dataset.id = idx
        const btnMenos = document.createElement(`button`)
        btnMenos.textContent = `-`
        btnMenos.classList.add(`btn-carrito`)
        btnMenos.dataset.id = idx

        btnMas.addEventListener(`click`, () => {
            carrito[idx].cantidad++
            guardar()
        })
        btnMenos.addEventListener(`click`, () => {
            carrito[idx].cantidad--
            if (carrito[idx].cantidad === 0) carrito.splice(idx, 1)
            guardar()
        })


        const seccionBtn = document.createElement(`div`)
        seccionBtn.append(btnMas, btnMenos)
        seccionBtn.classList.add(`primer-espacio`)


        const seccion = document.createElement(`div`)
        const agrupar = document.createElement(`div`)
        const agrupar_seccion = document.createElement(`div`)
        const img = document.createElement(`span`)
        const nombreProducto = document.createElement(`p`)
        const precio = document.createElement(`p`)
        const categoria = document.createElement(`p`)

        //agregar clases
        seccion.classList.add(`caja-carrito`)
        agrupar.classList.add(`agrupar`)
        img.classList.add(`caja-img`)
        // agrupar_seccion.classList.add(`caja-agrupada`)
        precio.classList.add(`caja-precio`)
        // agrupar_seccion.append(img, agrupar)
        agrupar.append(categoria, nombreProducto)
        seccion.append(seccionBtn, img, agrupar, precio)
        carritoLista.append(seccion)

        img.textContent = element.emoji
        nombreProducto.textContent = `${element.cantidad}x ${element.nombre}`
        categoria.textContent = element.categoria

        precio.textContent = `$${element.precio}`
    })
}



function calcularTotal() {
    if (carrito.length === 0) btn_vaciar.classList.add(`apagado`)
    else btn_vaciar.classList.remove(`apagado`)

    const valorTotal = carrito.reduce((acc, obj) => {
        return acc + (obj.cantidad * obj.precio)
    }, 0)
    contador_producto.textContent = `$${valorTotal}`

    const cantidades = carrito.reduce((acc, obj) => {
        return acc + obj.cantidad
    }, 0)
    contador.textContent = `${cantidades}`
    return valorTotal
}


function agregarAlCarrito(carritoObj) {
    const chequeo = carrito.find(elemnt => (elemnt.id === carritoObj.id))
    if (!chequeo) {
        carrito.push({ ...carritoObj, cantidad: 1 })
        guardar()

        localStorage.setItem(`carrito`, JSON.stringify(carrito))
    } else {
        chequeo.cantidad++
        guardar()
    }

}

btn_vaciar.addEventListener(`click`, () => {
    if (carrito.length > 0) {
        modalvaciar.classList.toggle(`modal-activo`)
    }
})
vaciar.addEventListener(`click`, () => {
    modalvaciar.classList.toggle(`modal-activo`)
    carrito = []
    localStorage.removeItem(`carrito`)
    guardar()
})
cancelar.addEventListener(`click`, () => {
    modalvaciar.classList.toggle(`modal-activo`)
})

function guardar() {
    renderCarrito(carrito)
    calcularTotal()
    localStorage.setItem(`carrito`, JSON.stringify(carrito))
}

botones.forEach(element => {

    element.addEventListener(`click`, () => {
        botones.forEach(e => {
            e.classList.remove(`activo`)
        })
        element.classList.add(`activo`)
        if (element.dataset.lista === `Todos`) renderCatalogo(productos)
        else {
            const copiaCarrito = productos.filter(obj => {
                return obj.categoria === element.dataset.lista
            })
            renderCatalogo(copiaCarrito)
        }
        // console.log(copiaCarrito)

    })
})

const texto = document.querySelector(`.texto`)
const listaProductosFinales = document.querySelector(`.listaProductosFinales`)
const aceptar = document.querySelector(`#aceptar`)




btn_pagar.addEventListener(`click`, () => {
    listaProductosFinales.textContent = ``
    texto.textContent = `la compra se efectuo correctamente por $${calcularTotal()}`
    modalPagar.classList.toggle(`modal-activo`)
    if (carrito.length === 0) {
        return texto.textContent = `no se ha agregado nada al carrito`

    }

    carrito.forEach(element => {
        const listanew = document.createElement(`li`)
        listanew.textContent = `${element.nombre} --- $${element.precio} x ${element.cantidad} = ${element.cantidad * element.precio}`
        listaProductosFinales.append(listanew)
    })
    carrito = []
    localStorage.removeItem(`carrito`)
    guardar()
})

aceptar.addEventListener(`click`, () => {
    modalPagar.classList.toggle(`modal-activo`)
})




renderCatalogo(productos)
renderCarrito(carrito)
calcularTotal()
