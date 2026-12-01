

const tareasPendientes = ["Aprender JS", "Hacer ejercicio"];
const tareasTrabajo = ["Revisar correo", "Subir entregas"];

const misTareas = ["Meditar", ...tareasPendientes, "Dormir temprano"]
const todasMisTareas = [...tareasPendientes, ...tareasTrabajo]


console.log(misTareas)
console.log(todasMisTareas)