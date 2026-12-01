// ==============================================================
// 04_Buscador_API/app.js
// ==============================================================

// Hoy unimos tus dos mundos:
// 1. fetch() + async/await + try/catch (Curso JS)
// 2. querySelector + addEventListener + innerHTML (Curso DOM)
//
// Dato nuevo:
//   caja.innerHTML = `<div class="perfil">...</div>`
//   A diferencia de .textContent (solo texto plano), .innerHTML
//   permite meter etiquetas HTML completas dentro de un contenedor.
const idInput = document.querySelector(`#idInput`)
const buscarBtn = document.querySelector(`#buscarBtn`)
const resultado = document.querySelector(`#resultado`)

buscarBtn.addEventListener(`click`, async () => {
    try {
        const input = idInput.value.trim()

        if (input === ``) {
            // var newDiv = document.createElement(`div`)
            return resultado.innerHTML = `<div class="error">"Escribre un ID valida"</div>`
        }

        resultado.innerHTML = `<div class="perfil">"⏳ Buscando..."</div>`

        const promise = await fetch(`https://jsonplaceholder.typicode.com/users/${input}`)
        if (!promise.ok) throw new Error(`Error HTTP: ${promise.status}`)

        const respuesta = await promise.json()
        console.log(respuesta)

        resultado.innerHTML = `<div class="perfil">
  <h2>${respuesta.name}</h2>
  <p>${respuesta.email}</p>
  <p>${respuesta.address.city}</p>
  <p>${respuesta.company.name}</p>
</div>`
    } catch (error) {
        resultado.innerHTML = `<div class="error">❌ ${error.message}
        usuario no existe </div>`;
    }

})