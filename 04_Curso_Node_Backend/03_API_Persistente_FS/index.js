require("dotenv").config()
const express = require("express")
const app = express()
const fs = require("fs/promises")
// let Date.now() = 1


app.use(express.json())
const PORT = process.env.PORT || 3000




async function LeerTareas() {
    const datos = JSON.parse(await fs.readFile("tareas.json", "utf-8"))

    return datos
}

async function guardarTareas(lista) {
    await fs.writeFile("tareas.json", JSON.stringify(lista, null, 2))
}

app.get(`/tareas`, async (req, res) => {
    res.json(await LeerTareas())
})

app.post(`/tareas`, async (req, res) => {
    let lista = await LeerTareas()

    const nuevaTarea = { id: Date.now(), ...req.body }
    lista.push(nuevaTarea)
    await guardarTareas(lista)

    res.status(201).json(nuevaTarea)
})

app.patch(`/tareas/:id`, async (req, res) => {
    const fix = req.body
    const id = Number(req.params.id)
    const tarea = await LeerTareas()
    const encontrada = tarea.find(element => (element.id === id))
    console.log(encontrada)

    if (!encontrada) return res.status(404).json({ error: `No se encontro la tarea` })

    encontrada.tarea = fix.tarea
    if (fix.fecha_limite !== undefined) encontrada.fecha_limite = fix.fecha_limite

    await guardarTareas(tarea)
    res.json(tarea)
})


app.delete(`/tareas/:id`, async (req, res) => {
    const listaTareas = await LeerTareas()
    const id = Number(req.params.id)

    const chequeo = listaTareas.find(element => (element.id === id))
    if (!chequeo) return res.status(404).json({ error: `No se encontro la tarea` })

    const tareasfiltro = listaTareas.filter(element => (element.id !== id))

    await guardarTareas(tareasfiltro)
    res.json(`se elimino la tarea`)
})






// async function start() {
//     const datos = await LeerTareas()
//     if (datos) console.log(datos)
// }


app.listen(PORT, () => {
    console.log(`esta aplicacion esta corriendo en localhost:${PORT}`)
    console.log(`esto es una aplicacion para guardar datos en memoria`)
})