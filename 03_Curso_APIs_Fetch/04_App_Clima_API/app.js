// const api_ciudad = `https://geocoding-api.open-meteo.com/v1/search?name=Caracas&count=1&language=es`
// const api_ciudad = `https://geocoding-api.open-meteo.com/v1/search?name=Caracas&count=1&language=es`
// const api_clima = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`

const weatherCodes = {
    0: "☀️ Despejado",
    1: "🌤️ Mayormente despejado",
    2: "⛅ Parcialmente nublado",
    3: "☁️ Nublado",
    45: "🌫️ Neblina",
    48: "🌫️ Niebla con escarcha",
    51: "🌦️ Llovizna ligera",
    53: "🌦️ Llovizna moderada",
    55: "🌧️ Llovizna intensa",
    56: "🌧️ Llovizna helada ligera",
    57: "🌧️ Llovizna helada intensa",
    61: "🌧️ Lluvia ligera",
    63: "🌧️ Lluvia moderada",
    65: "🌧️ Lluvia fuerte",
    66: "🌧️ Lluvia helada ligera",
    67: "🌧️ Lluvia helada fuerte",
    71: "❄️ Nieve ligera",
    73: "❄️ Nieve moderada",
    75: "❄️ Nieve fuerte",
    77: "🌨️ Granizo fino",
    80: "🌦️ Chubascos ligeros",
    81: "🌧️ Chubascos moderados",
    82: "⛈️ Chubascos violentos",
    85: "🌨️ Nevadas ligeras",
    86: "🌨️ Nevadas fuertes",
    95: "⛈️ Tormenta eléctrica",
    96: "⛈️ Tormenta con granizo ligero",
    99: "⛈️ Tormenta con granizo fuerte"
}

let despliegue = document.querySelector(`#despliegue`)
const buscador = document.querySelector(`#buscador`)
const btn_buscar = document.querySelector(`#btn-buscar`)



async function infoCiudad(ciudad) {
    despliegue.textContent = `Cargando..`
    try {
        const promise = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ciudad}&count=1&language=es`)
        if (!promise.ok) throw new Error(`Error HTTP: ${promise.status}`)

        const resolve = await promise.json()
        if (!resolve.results) {
            despliegue.textContent = `Ciudad no encontrada`
            return
        }

        const { latitude, longitude, name, country } = resolve.results[0]

        const secondPromise = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`)

        if (!secondPromise.ok) throw new Error(`Error HTTP: ${secondPromise.status}`)

        const secondResolve = await secondPromise.json()

        localStorage.setItem(`ciudad`, JSON.stringify(ciudad))
        return {
            name,
            country,
            temperature: secondResolve.current_weather.temperature,
            emoji: secondResolve.current_weather.weathercode,
            velocidad: secondResolve.current_weather.windspeed
        }


    } catch (error) {
        console.log(`hubo un error en la peticion ${error.message}`)
    }
}

function pintar(data) {
    despliegue.textContent = ``

    const article1 = document.createElement(`article`)
    article1.classList.add(`tarjeta`)
    const article2 = document.createElement(`article`)
    article2.classList.add(`tarjeta`)

    const eciudad = document.createElement(`p`)
    eciudad.classList.add(`etiqueta`)
    eciudad.textContent = `Ciudad`
    const epais = document.createElement(`p`)
    epais.classList.add(`etiqueta`)
    epais.textContent = `Pais`
    const eTemperatura = document.createElement(`p`)
    eTemperatura.classList.add(`etiqueta`)
    eTemperatura.textContent = `Temperatura`
    const evelocidad = document.createElement(`p`)
    evelocidad.classList.add(`etiqueta`)
    evelocidad.textContent = `Velocidad`


    const ciudad = document.createElement(`p`)
    ciudad.classList.add(`contenido`)
    ciudad.textContent = data.name
    const pais = document.createElement(`p`)
    pais.classList.add(`contenido`)
    pais.textContent = data.country
    const Temperatura = document.createElement(`p`)
    Temperatura.classList.add(`contenido`)
    Temperatura.textContent = `${data.temperature} °C`
    const velocidad = document.createElement(`p`)
    velocidad.classList.add(`contenido`)
    velocidad.textContent = `${data.velocidad} km/h`

    article1.append(
        eciudad,
        ciudad,
        epais,
        pais,
        eTemperatura,
        Temperatura,
        evelocidad,
        velocidad
    )

    const emoji = document.createElement(`p`)
    emoji.classList.add(`emoji`)
    emoji.textContent = weatherCodes[data.emoji].split(` `)[0]
    const Temoji = document.createElement(`p`)
    Temoji.classList.add(`Temoji`)
    Temoji.textContent = weatherCodes[data.emoji].split(` `).slice(1).join(` `)

    // console.log(weatherCodes[data.emoji].split(` `).slice(1,3).join(` `))

    article2.append(
        emoji,
        Temoji
    )

    despliegue.append(
        article1,
        article2
    )


}


btn_buscar.addEventListener(`click`, () => {

    const valor = buscador.value
    if (!valor.trim()) return
    inicio(valor)
})

buscador.addEventListener(`keydown`, (e) => {
    if (e.key === `Enter`) btn_buscar.click()
})



async function inicio(valor) {

    if (valor == undefined) {
        valor = JSON.parse(localStorage.getItem(`ciudad`)) || `Caracas`
    }
    const data = await infoCiudad(valor)
    if (data) {
        pintar(data)
    }
}

inicio()
