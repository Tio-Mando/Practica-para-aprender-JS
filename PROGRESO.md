# Contexto de Mentoría y Progreso — Armando (Tio-Mando)

> **Instrucción para el asistente en Mac / nuevo dispositivo:**  
> Lee este archivo completo antes de responder. Aquí está todo el historial, preferencias de aprendizaje y el punto exacto donde quedamos.

---

## 1. Perfil y Preferencias de Aprendizaje (MUY IMPORTANTE)
- **Estudiante:** Armando (30 años), estudiando para convertirse en **Desarrollador Junior Full-Stack JS**.
- **Idioma:** Español. Explicaciones concisas, visuales, prácticas y directas al grano.
- **Cómo enseñarle:**
  - **NO darle menús de opciones** sobre qué estudiar después (*"el que me des opciones me pone nervioso"*). Actúa como mentor decidido que elige y guía el siguiente paso lógico.
  - **NO darle plantillas HTML/CSS/JS pre-escritas** en sus prácticas: crear archivos en blanco (o carpetas) y darle **directivas / requisitos claros** para que él analice, diseñe y escriba el código desde cero.
  - Cuando pida arrays/objetos de datos de ejemplo (como listas de productos o diccionarios de colores/códigos), **no incluir comentarios dentro del código generado**.
  - Revisar su código con honestidad constructiva (señalando bugs reales como `return` faltantes, listeners anidados, especificidad CSS, etc.).
- **Portafolio en vivo (GitHub Pages):**  
  `https://tio-mando.github.io/Practica-para-aprender-JS/`  
  Al completar cada práctica nueva, actualizar el `index.html` raíz del repositorio y hacer `git commit` + `git push`.

---

## 2. Módulos Completados

### Módulo 1 — `01_Curso_JavaScript` (Completado)
- Fundamentos de JS: variables, funciones puras, spread/rest operator, métodos de arrays (`.map`, `.filter`, `.find`, `.reduce`, `.forEach`, `.splice`), objetos, destructuring, scope/closures, asincronía básica, clases.
- Además completó al 100% los ejercicios de debugging con Jest del repo de su hermano (`debugging-exercises`, ejercicios `64`–`82`).

### Módulo 2 — `02_Curso_HTML_CSS_DOM` (Completado — 16 prácticas)
- HTML semántico, CSS Flexbox y Grid (`minmax`, `auto-fill`, `min-height: 0`, `flex-shrink: 0`), `@keyframes`, transiciones, `classList`, `dataset`, `localStorage`, modales.
- Proyecto final destacado: `16_Mini_Tienda_Carrito` (catálogo dinámico, filtros, carrito persistente en `localStorage`, modal de confirmación y factura).

### Módulo 3 — `03_Curso_APIs_Fetch` (Completado — 5 prácticas)
1. `01_Primera_Peticion_Fetch`: RandomUser API (`fetch`, `async/await`, `try/catch/finally`, `:disabled`).
2. `02_Buscador_Rick_Y_Morty`: Lista múltiple, filtro en vivo por nombre/estado/especie, clases dinámicas.
3. `03_Pokedex_API`: `Promise.all()`, paginación real (`limit` + `offset`), degradados dinámicos con `linear-gradient` + optional chaining (`?.`).
4. `04_App_Clima_API`: Peticiones encadenadas entre 2 APIs (Open-Meteo Geocoding + Forecast), diccionario `weatherCodes`, `localStorage`.
5. `05_CRUD_Notas_API`: CRUD completo (`GET`, `POST`, `PATCH`, `DELETE`) contra JSONPlaceholder + sincronización con `localStorage`.

### Módulo 4 — `04_Curso_Node_Backend` (En progreso — completadas 4 prácticas)
*Contexto: Su hermano (programador) le recomendó entender bien cómo funciona un servidor en Node.js antes de pasar a React (siguiendo también la ruta de Platzi "Desarrollo Backend con Node.js").*
1. `01_Primer_Servidor_Express`: Primer servidor con Express, rutas `GET`, `res.send`, `res.json`, `req.params.id`, `404`.
2. `02_API_CRUD_Express`: `app.use(express.json())`, CRUD en memoria (`GET`, `POST`, `PATCH`, `DELETE`), pruebas con Thunder Client, `Date.now()`.
3. `03_API_Persistente_FS`: Persistencia en disco con `fs/promises` (`readFile`, `writeFile`), variables de entorno con `dotenv` + `.env` (protegido en `.gitignore`), scripts en `package.json` (`node --watch-path=index.js index.js`).
4. `04_Fullstack_Tareas_CORS`: Primer proyecto **Full-Stack** completo (`backend/` Express + `cors` + `tareas.json` + `.env` conectado a `frontend/` con `fetch`, checkbox persistente con `PATCH` y menú contextual con clic derecho `contextmenu` para `DELETE`).

---

## 3. Siguiente Paso Exacto (Dónde quedamos)
Al retomar en la Mac:
1. **En Node.js / Backend (Práctica 05 — Arquitectura y Validación):**
   - Separar rutas usando **`express.Router()`** (carpeta `routes/`) y middlewares propios (ej. logger de peticiones + manejo centralizado de errores + validación de `req.body` + `path.join(__dirname, "tareas.json")`).
2. **Después de cerrar Node básico:**
   - Base de datos real (PostgreSQL / SQLite o Prisma) **o** salto directo al **Módulo 5: React** (Vite + componentes + `useState` + `useEffect` conectado a su propio backend Express).

---

## 4. Notas Rápidas para trabajar en Mac
- `node_modules` y `.env` están en `.gitignore` y no se suben a GitHub.
- Para correr cualquier proyecto de `04_Curso_Node_Backend` en la Mac:
  1. Entra a la carpeta del proyecto (en `04_Fullstack_Tareas_CORS`, el `package.json` está en la carpeta padre de `backend/`).
  2. Corre `npm install`.
  3. Crea su archivo `.env` con `PORT=3000` si aplica.
