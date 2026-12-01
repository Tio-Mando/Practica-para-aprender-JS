

const perfil = {
  usuario: "dev_junior",
  email: "test@correo.com",
  activo: false,
  visitas: 12
};


const perfilActualizado = {
    ...perfil,
    activo: true,
    visitas: perfil.visitas + 1,
    rol: "admin"
}

console.log(perfilActualizado)
console.log("-------------------")
console.log(perfil)