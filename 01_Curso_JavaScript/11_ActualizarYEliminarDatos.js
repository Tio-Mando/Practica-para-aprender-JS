// ==============================================================
// 11_ActualizarYEliminarDatos.js
// ==============================================================

// --- EL CÍRCULO COMPLETO: C.R.U.D. ---
// En el mundo del desarrollo web, todo sistema gira alrededor de CRUD:
//   C - Create  (POST)   -> Ya lo dominas ✅
//   R - Read    (GET)    -> Ya lo dominas ✅
//   U - Update  (PATCH)  -> Lo conquistaremos hoy 🎯
//   D - Delete  (DELETE) -> Lo conquistaremos hoy 🎯

// Hoy completamos las 4 operaciones fundamentales de internet.


async function parche(idPost) {
    try {

        const modificacion = await fetch(`https://jsonplaceholder.typicode.com/posts/${idPost}`,
            {
                method: `PATCH`,
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({ title: `nuevo titulo` })

            }
        )

        if (!modificacion.ok) throw new Error(`Error HTTP: ${modificacion.status}`)

        const respuesta = await modificacion.json()

        console.log(respuesta)

    } catch (error) {
        console.log(`Error HTTP: ${error.message}`)
    }

}

// parche(1)

async function borrar(idPost) {

    try {
        console.log(`🗑️ ELIMINANDO PUBLICACIÓN (ID: ${idPost})...`)
        const elementoaborrar = await fetch(`https://jsonplaceholder.typicode.com/posts/${idPost}`,
            {
                method: `DELETE`
            }
        )

        if (!elementoaborrar.ok) throw new Error(`Error HTTP: ${elementoaborrar.status}`)

        const respuesta = await elementoaborrar.json()

        console.log(`✅ Publicación eliminada con éxito del servidor.`)
        console.log(`Código de respuesta del servidor: ${ elementoaborrar.status}`)

        console.log(respuesta)

    } catch (error) {
        console.log(`Erro HTTP : ${error.message}`)
    }
}

borrar(1)