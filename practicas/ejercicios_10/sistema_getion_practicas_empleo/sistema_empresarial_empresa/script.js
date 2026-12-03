const empleados = [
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

function mostrarEmpleado(empleado){
    return(`
        Nombre: ${empleado.id}\n
        Apellido: ${empleado.nombre}\n
        Edad: ${empleado.edad}\n
        Departamento: ${empleado.Departamento}\n
        Salario: ${empleado.Salario}\n
        Activo: ${empleado.Activo}\n
        Habilidades: ${empleado.Habilidades}\n`)
}

function mostrarEmpleados(){
    if(empleados.lenght === 0){
        alert(`No hay empleados disponibles`)
        return
    }
    let resultado = "LISTA DE RESULTADOS \n";

    for(const empleadosEmpresa of empleados){
       resultado += (`Los empleados son: ${mostrarEmpleado(empleadosEmpresa) }`)
    }

    alert(resultado)
}

mostrarEmpleados();

function agregarEmpleados(){

    if(empleados === 0){
        prompt(`Desea agregar sersultados`)
        return
    }

    let id = Number(prompt("Ingrese su ID"));
    let nombre = prompt("Ingrese su nombre")
    let edad = Number(prompt("Ingrese su Edad"))
    let Departamento = prompt("Ingrese su departamento")
    let Salario = Number(prompt("Ingrese su salario"))
    let Habilidades = prompt("Ingrese su habilidades")
    empleados.push({
        id: id,
        nombre: nombre,
        edad: edad,
        Departamento: Departamento,
        Salario: Salario,
        Activo: true,
        Habilidades: Habilidades
    })

    for(sx)
    
    if(empleados.length === 0){
        alert(`Los empleados no fueron agregados`)
    }else{
        alert(`Empleados agregados correctamente${empleados}`)
       return;
    }
    
}

agregarEmpleados()
