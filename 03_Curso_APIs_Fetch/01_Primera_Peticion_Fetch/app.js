const api = `https://randomuser.me/api/`

const nombre = document.querySelector(`#nombre`)
const correo = document.querySelector(`#correo`)
const pais = document.querySelector(`#pais`)
const imagen = document.querySelector(`#imagen`)

const btn = document.querySelector(`#btn`)

async function verUser() {
    try {
        const question = await fetch(api)
        if (!question.ok) throw new Error(`error HTTP: ${question.status}`)

        const response = await question.json()
        console.log(response.results[0])

        const { name, email, location, picture } = response.results[0]


        nombre.textContent = `${Object.values(name).join(` `)}`
        correo.textContent = `${email}`
        pais.textContent = `${location.country}`
        imagen.src = `${picture.large}`

    } catch (error) {
        console.log(`Error en el reporte:, ${error.message}`)
    } finally {
        btn.disabled = false
        btn.textContent = `Nuevo usuario`
    }
}

btn.addEventListener(`click`, () => {
    btn.disabled = true
    btn.textContent = `Cargando...`
    verUser()


})



verUser()