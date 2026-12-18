require("dotenv").config()
const express = require("express")
const cors = require(`cors`)
const app = express()
const fs = require("fs/promises")

app.use(express.json())
app.use(cors())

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

    const nuevaTarea = { id: Date.now(), tarea: req.body.tarea, estatus: `Por hacer` }
    lista.push(nuevaTarea)
    await guardarTareas(lista)
    console.log(`------------------`)
    console.log(nuevaTarea)

    res.status(201).json(nuevaTarea)
})

app.patch(`/tareas/:id`, async (req, res) => {
    const fix = req.body
    const id = Number(req.params.id)
    const tarea = await LeerTareas()
    const encontrada = tarea.find(element => (element.id === id))

    if (!encontrada) return res.status(404).json({ error: `No se encontro la tarea` })


    if (fix.tarea !== undefined) encontrada.tarea = fix.tarea
    if (fix.estatus !== undefined) encontrada.estatus = fix.estatus
    
    console.log(`----------`)
    console.log(tarea)
    console.log(fix)
    
    await guardarTareas(tarea)
    res.json(encontrada)
})


app.delete(`/tareas/:id`, async (req, res) => {
    const listaTareas = await LeerTareas()
    const id = Number(req.params.id)
    
    const chequeo = listaTareas.find(element => (element.id === id))
    if (!chequeo) return res.status(404).json({ error: `No se encontro la tarea` })
        
        const tareasfiltro = listaTareas.filter(element => (element.id !== id))
        
        await guardarTareas(tareasfiltro)
        res.json(`se elimino la tarea`)
        console.log(`se elimino la tarea ${req.params.id}`)
    })




app.listen(PORT, () => {
    console.log(`esta aplicacion esta corriendo en localhost:${PORT}`)
    console.log(`esto es una aplicacion para guardar datos en memoria`)
})