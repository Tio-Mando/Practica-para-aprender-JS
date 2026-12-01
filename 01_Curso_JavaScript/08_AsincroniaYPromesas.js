// // ==============================================================
// // 08_AsincroniaYPromesas.js
// // ==============================================================

// // --- PARTE 1: El enigma del orden de ejecución ---
// // // ¿En qué orden crees que saldrán estos 3 mensajes en la terminal?

// // console.log("1. Solicitando retiro al cajero...");

// // setTimeout(() => {
// //     console.log("2. 💳 Servidor del banco: Retiro aprobado (tardó 2 segundos)");
// // }, 2000);

// // console.log("3. 📱 La pantalla del usuario sigue respondiendo sin congelarse");


// // --- PARTE 2: La Promesa del Banco (Próximo paso) ---
// // Una Promesa (Promise) es un objeto que representa algo que terminará en el futuro.
// // Tiene dos caminos:
// //   - resolve(): Cumplió la promesa con éxito.
// //   - reject(): Ocurrió un error o no se pudo cumplir.

// function transferirDinero(monto, saldoDisponible) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (monto <= saldoDisponible) {
//                 resolve(`Transferencia aprobada por $${monto}. Saldo restante: $${saldoDisponible - monto}`);
//             } else {
//                 reject(`Fondos insuficientes. Quieres transferir $${monto} pero solo tienes $${saldoDisponible}`);
//             }
//         }, 1500);
//     });
// }

// // Descomentaremos esto en el siguiente paso para probarlo con async / await:
// transferirDinero(50, 100);

// async function procesarTransferencia() {
//     try {
//         console.log("Iniciando trámite bancario...");

//         // Esperamos 1.5 segundos a que el banco responda:
//         const respuesta = await transferirDinero(150, 100);
//         console.log("✅ ÉXITO:", respuesta);

//     } catch (error) {
//         console.log("❌ ERROR:", error);
//     }
// }

// // procesarTransferencia();



// async function consultarServidorReal() {
//     try {
//         console.log("\n📡 Conectando con servidor en internet...");

//         // 1. Pedimos datos a una API pública gratuita en la nube:
//         const respuesta = await fetch("https://jsonplaceholder.typicode.com/users/1");

//         // 2. Convertimos el texto que llegó en un objeto JavaScript:
//         const usuario = await respuesta.json();

//         // 3. Mostramos los datos que viajaron por la red:
//         console.log("✅ Datos recibidos con éxito:");
//         console.log("Nombre:", usuario.name);
//         console.log("Email:", usuario.email);
//         console.log("Ciudad:", usuario.address.city);

//     } catch (error) {
//         console.log("❌ Error de conexión:", error);
//     }
// }

// consultarServidorReal();



function validarCredenciales(usuario, clave) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (usuario === `admin` && clave === `1234`) {
                resolve(`Acceso concedido. ¡Bienvenido Admin!`)
            }
            else {
                reject(`usuario o contrasena incorrecta`)
            }
        }, 1500)

    })
}

async function probarLogin(usuario, clave) {
    try {
        const restuesta = await validarCredenciales(usuario, clave)
        console.log(restuesta)
    } catch (error) {
        console.log("❌ ERROR:", error);
    }

}

// probarLogin("admin", "1234")
// probarLogin("pepe", "9999")

async function obtenerPublicacion(id) {
    try {
        // 1. Pide el post usando la variable 'id' dentro de la URL con comillas invertidas:
        //    https://jsonplaceholder.typicode.com/posts/${id}

        const posts = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        // 2. Convierte con .json()


        const Resolve = await posts.json()
        console.log(Resolve)
        // 3. Imprime posts.title y post.body
        console.log(`el titulo del post es ${Resolve.title}`)
        console.log(`//////////////////////`)
        console.log(` El body es ${Resolve.body}`)
    } catch (error) {
        console.log("Error al buscar el post:", error);
    }
}

// Pruébalo al final con cualquier número de ID:
obtenerPublicacion(1000);