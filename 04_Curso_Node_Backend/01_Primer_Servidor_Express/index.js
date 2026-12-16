const express = require("express")
const app = express()

const productos = [
    {
        elemento: `carro`,
        precio: 2000,
        cantidad: 25,
        id: 1
    },
    {
        elemento: `moto`,
        precio: 200,
        cantidad: 15,
        id: 2
    },
    {
        elemento: `scutter`,
        precio: 100,
        cantidad: 5,
        id: 3
    },
    {
        elemento: `mono-patin`,
        precio: 10,
        cantidad: 2,
        id: 4
    },
    {
        elemento: `lancha`,
        precio: 250,
        cantidad: 55,
        id: 5
    },
]

app.get("/", (req, res) => {
    res.send("Hola desde mi propio servidor")
})

app.get("/productos", (req, res) => {
    res.json(productos)

})

app.get("/productos/:id", (req, res) => {
    const idNumber = Number(req.params.id)
    const chequeo = productos.find(element => {
        return element.id === idNumber
    })
    if (chequeo) res.json(chequeo)
    else res.status(404).json({
        error: "Producto no encontrado"
    })
})

app.listen(3000, () => {
    console.log("Servidor Corriendo en http://localhost:3000")
})