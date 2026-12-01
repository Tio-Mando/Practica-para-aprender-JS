// ==============================================================
// 09_ConsumoDeAPIsYTransformacion.js
// ==============================================================

// --- REPASO DE LO APRENDIDO ---
// Ya dominas:
// 1. Arrays y métodos funcionales (map, filter, reduce, find).
// 2. Inmutabilidad y desestructuración (...).
// 3. Asincronía con async / await y try / catch.

// Hoy damos el paso profesional: UNIR TODO.
// En el mundo real, los datos vienen de una API como un array gigante,
// y nosotros debemos validarlos, filtrarlos y darles formato.


// ==============================================================
// PARTE 1: La trampa de fetch() y el chequeo de "response.ok"
// ==============================================================
// ¿Sabías que si una API te da un error 404 (No Encontrado),
// fetch() NO se va al catch por sí solo?
// Debemos verificar siempre la propiedad: respuesta.ok

async function obtenerpostsSeguro(id) {
    try {
        console.log(`📡 Consultando posts ID: ${id}...`);
        const respuesta = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

        // Verificamos si la respuesta del servidor fue exitosa (código 200 al 299)
        if (!respuesta.ok) {
            throw new Error(`El servidor respondió con estado: ${respuesta.status} (No encontrado o error)`);
        }

        const posts = await respuesta.json();
        console.log(`✅ posts encontrado: ${posts.name} (${posts.email})`);

    } catch (error) {
        console.log(`❌ Atrapamos el error con éxito -> ${error.message}`);
    }
}

// Pruébalo:
// 1. Con un ID que existe (ej: 1):
// obtenerpostsSeguro(1); 

// 2. Con un ID que no existe (ej: 999):
// obtenerpostsSeguro(999);


// ==============================================================
// PARTE 2: El Reto de hoy (Listas masivas + Métodos de Array)
// ==============================================================
// Cuando descomentes la función de abajo o la ejecutes,
// tu misión será recibir la lista de 10 postss y transformarla.

async function reportepostss() {
    try {
        console.log("\n📦 Descargando directorio completo de postss...");
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`);

        const postss = await respuesta.json();

        console.log(`👥 Total de postss recibidos: ${postss.length}`);

        // AQUÍ ESCRIBIRÁS TU CÓDIGO (Retos A, B y C que veremos a continuación)
        // console.log(postss)
        const directorioLimpio = postss.map(posts => ({
            nombre: posts.name,
            email: posts.email,
            ciudad: posts.address.city

        }))

        const cuantasComerciales = directorioLimpio.filter(directorio => /\.biz$/.test(directorio.email))


        console.log(directorioLimpio)
        console.log(cuantasComerciales)

    } catch (error) {
        console.log("❌ Error en el reporte:", error.message);
        console.log(error.message);
        console.log(error);
    }
}

// reportepostss();

async function obtenerResumenposts(idposts) {
    // Tu lógica aquí...

    try {
        const respuesta = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${idposts}`)
        // console.log(respuesta)
        if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`)

        const posts = await respuesta.json()
        console.log(posts)

        // ______________-----------------------------//
        console.log(`📊 REPORTE DE ACTIVIDAD (posts ID: ${idposts})`)
        console.log(`Total de publicaciones: ${posts.length}`)
        console.log(`Primeros 3 títulos:`)
        posts.slice(0, 3).forEach((post, i) => console.log(`${i + 1}. ${post.title}`))


    } catch (error) {
        console.log(`❌ Error en el reporte:`, error.message)
    }
}


// obtenerResumenposts(3)



async function obtenerPerfilCompleto(id) {
    try {
        const [resUsuario, resPosts] = await Promise.all([
            fetch(`https://jsonplaceholder.typicode.com/users/${id}`),
            fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
        ]);

        if (!resUsuario.ok) throw new Error(`Error HTTP: ${resUsuario.status}`)
        if (!resPosts.ok) throw new Error(`Error HTTP: ${resPosts.status}`)

        const usuario = await resUsuario.json()
        const postUsuario = await resPosts.json()

        // console.log(usuario)
        // console.log(postUsuario)

        console.log(`👤 PERFIL COMPLETO`)
        console.log(`Nombre: ${usuario.name}`)
        console.log(`Email: ${usuario.email}`)
        console.log(`Ciudad: ${usuario.address.city}`)
        console.log(`Total de publicaciones activas: ${postUsuario.length}`)
        console.log(`Último post publicado: ${postUsuario[postUsuario.length - 1].title}`)

    } catch (error) {
        console.log("❌ Error:", error.message)
    }
}

obtenerPerfilCompleto(1)