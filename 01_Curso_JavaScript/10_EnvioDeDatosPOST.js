// ==============================================================
// 10_EnvioDeDatosPOST.js
// ==============================================================

// --- DE LECTOR A CREADOR ---
// Hasta ahora solo usábamos GET (leer datos del servidor).
// Hoy aprenderemos a usar POST (enviar y crear datos nuevos).

// ¿Qué necesita un POST en fetch()?
// fetch(url, {
//     method: "POST",                               // 1. La acción
//     headers: { "Content-Type": "application/json" }, // 2. La etiqueta (qué formato enviamos)
//     body: JSON.stringify(nuevoObjeto)             // 3. El paquete convertido en texto
// });


// ==============================================================
// RETO 1: Publicar un nuevo Post en la red
// ==============================================================
// En JSONPlaceholder existe el endpoint:
// URL: "https://jsonplaceholder.typicode.com/posts"
//
// Tu misión será crear una función llamada crearNuevoPost(titulo, contenido, idAutor)
// que envíe esos datos y reciba la confirmación del servidor.

async function crearNuevoPost(titulo, contenido, idAutor) {

    try {
        console.log(`🚀 PUBLICANDO EN EL SERVIDOR...`)


        const url = "https://jsonplaceholder.typicode.com/posts"
        const postNew = await fetch(url, {
            method: `POST`,
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
                tittle: titulo,
                body: contenido,
                userID: idAutor
            })
        })

        if (!postNew.ok) throw new Error(`Error HTTP: ${postNew.status}`)

        const respuestaServer = await postNew.json()
        console.log(`✅ ¡Publicación creada con éxito!`)
        console.log(`ID asignado por el servidor: ${respuestaServer.id}`)
        console.log(`titulo: ${respuestaServer.tittle}`)
        console.log(`autor ID: ${idAutor}`)

    } catch (error) {
        console.log(`Error en el reporte`, error.message)
    }


}

// crearNuevoPost(`post de armando`, `armando creo un post en la noche y todo salio bien`, 1251)


async function registrarCliente(nombre, email, coudad) {

    try {
        if (nombre.length < 3) throw new Error("El nombre debe tener al menos 3 caracteres.")
        if (!email.includes(`@`)) throw new Error("El correo electrónico no es válido.")

        const contenido = {
            name: nombre,
            email: email,
            address: {
                city: coudad
            }
        }

        const NewCliente = await fetch(`https://jsonplaceholder.typicode.com/users`, {
            method: `POST`,
            headers: { "content-type": "application/json" },
            body: JSON.stringify(contenido)
        })

        if (!NewCliente.ok) throw new Error(`Error HTTP: ${NewCliente.status}`)

        const respuestaServer = await NewCliente.json()

        console.log(respuestaServer)

        console.log(`🎉 ¡CLIENTE REGISTRADO CON ÉXITO!`)
        console.log(`ID asignado: ${respuestaServer.id}`)
        console.log(`nombre: ${respuestaServer.name}`)
        console.log(`email: ${respuestaServer.email}`)
        console.log(`ciudad: ${respuestaServer.address.city}`)


    } catch (error) {
        console.log(`ERROR HTTP: ${error.message}`)
    }
}


registrarCliente("Ca", "carlos@gmail.com", "Monterrey");