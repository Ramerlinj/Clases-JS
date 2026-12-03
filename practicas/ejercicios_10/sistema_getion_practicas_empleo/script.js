const empleadosGetions = [
    {
        id: 1001,
        nombre: "Carlos",
        edad: 25,
        Departamento: "Tecnología",
        Salario: 45000,
        Activo: true,
        Habilidades: ["JavaScript", "React", "SQL"]
    },
    {
        id: 2002,
        nombre: "Esmeralda Oviedo",
        edad: 35,
        Departamento: "Servio al cliente",
        Salario: 50000,
        Activo: true,
        Habilidades: ["English", "Comunicacion", "Excel"]
    },
    {
        id: 3003,
        nombre: "Rosanna Vicente",
        Edad: 23,
        Departamento: "Programacion Web",
        Salario: null,
        Activo: true,
        Habilidades: ["Programadora", "Estilista", "Ingles", "Mesoterapeuta"]

    },
    {
        id: 4004,
        nombre: "Miguel Vicente",
        edad: 52,
        Departamento: "Mesajero",
        Salario: 20000,
        Activo: true,
        Habilidades: ["Comunicacion Social", "Con las matematicas", "Recordar"]
    },
    {
        id: 5005,
        nombre: "Alex castillo",
        edad: 34,
        Departamento: "Tecnología",
        Salario: 80000,
        Activo: "NO",
        Habilidades: ["JavaScript", "HTML", "SCC"]
    },
    {
        id: 6006,
        nombre: "Ruth esther",
        edad: 29,
        Departamento: "Mecadeo",
        Salario: 60000,
        Activo: true,
        Habilidades: ["Comunicacion", "Relaciones"]
    }

]

const idUnico = empleadosGetions[0].id

empleadosGetions.push({ //agregue nuevos empleados
    id: 7007,
    nombre: "Geronimo castillo",
    edad: 30,
    Departamento: "Cocina",
    Salario: 30000,
    Activo: true,
    Habilidades: ["Repostreria", "Batender"]
},
    {
        id: 3003,
        nombre: "Geogina duluck",
        edad: 40,
        Departamento: "Precentadora",
        Salario: 110000,
        Activo: "NO",
        Habilidades: ["Hablar", "Negocios"]
    },
    {
        id: 9009,
        nombre: "Lolita castro",
        edad: 21,
        Departamento: "Negocios",
        Salario: 90000,
        Activo: "NO",
        Habilidades: ["Extrategias de ventas", "Comercializa"]
    })

const eliminarUltimo = empleadosGetions.pop() //elimine el ultimo empleado
console.log(eliminarUltimo)


const BuscarId = empleadosGetions.find(identificador => identificador.id == 2002) //Buscar id
console.log(BuscarId)

const buscarDepartamentos = "Precentadora"; //Buscar si existe un departamento


for (let Empleados of empleadosGetions) {

    if (Empleados.Departamento.includes(buscarDepartamentos)) {
        console.log(`El departamento ${buscarDepartamentos} existe`)
    }

}
const buscarEmpleadosaActivos = empleadosGetions.filter(Empleados => Empleados.nombre && Empleados.Activo === true)
console.log(buscarEmpleadosaActivos) // empleados activos

const buscarEmpleadosaInactivo = empleadosGetions.filter(inactivo => inactivo.nombre && inactivo.Activo === "NO")
console.log(buscarEmpleadosaInactivo) //empleados inactivos

console.log(empleadosGetions.length) //Nombre de empleados

// const promedio = empleadosGetions.reduce((total, salario) => total + salario.Salario, 0) / empleadosGetions.length;
// console.log(`El promedio es: ${promedio}`)

