const express = require("express")
const app = express()
app.use(express.json())

let tareas = [
    {
        id: 1,
        materia: `Castellano`,
        entregar: new Date(`10/12/2025`)
    },
    {
        id: 2,
        materia: `Matematicas`,
        entregar: new Date(`08/12/2025`)
    },
    {
        id: 3,
        materia: `Ciencia`,
        entregar: new Date(`11/12/2025`)
    }
]


app.get("/tareas", (req, res) => {
    res.json(tareas)
})

app.post(`/tareas`, (req, res) => {
    const nuevaTarea = {
        id: Date.now(),
        ...req.body,
        entregar: new Date()
    }
    tareas.push(nuevaTarea)
    res.status(201).json(nuevaTarea)
})

app.patch(`/tareas/:id`, (req, res) => {
    const idNumber = Number(req.params.id)
    const tarea = tareas.find(element => (element.id === idNumber))

    if (!tarea) res.status(404).json({ error: "no se a encontrado la tarea" })
    else tarea.materia = req.body.materia

    res.json(tarea)
})


app.delete(`/tareas/:id`, (req, res) => {
    const idNumber = Number(req.params.id)
    const tarea = tareas.find(element => (element.id === idNumber))

    if (!tarea) return res.status(404).json({ error: `no se encontro la tarea` })
    else tareas = tareas.filter(element => (element.id !== idNumber))

    return res.json({message: `tarea eliminada`})



})


app.listen(3000, () => {
    console.log(`listo esta montado el servidor en http://localhost:3000`)
})