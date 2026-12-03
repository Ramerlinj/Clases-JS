const empleados = [
    {
        id: 1001,
        nombre: "Carlos",
        edad: 25,
        Departamento: "tecnologia",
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
        edad: 23,
        Departamento: "Programacion Web",
        Salario: 9000,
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
        Departamento: "tecnologia",
        Salario: 800,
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
    let resultado = "";
    
    for(const empleadosEmpresa of empleados){
        resultado += alert(`Los empleados son: ${mostrarEmpleado(empleadosEmpresa) }`)
    }
    
}


function agregarEmpleado(empleado){

    let id = Number(prompt("Ingrese su ID"));
    let nombre = prompt("Ingrese su nombre")
    let edad = Number(prompt("Ingrese su Edad"))
    let Departamento = prompt("Ingrese su departamento")
    let Salario = Number(prompt("Ingrese su salario"))
    let Habilidades = prompt("Ingrese su habilidades")
    
   let nuevoEmpleado = {
    id: id,
    nombre: nombre,
    edad: edad,
    Departamento: Departamento,
    Salario: Salario,
    Activo: true,
    Habilidades: Habilidades
   };

   empleado.push(nuevoEmpleado);

   alert(`EMPLEADO AGREGADO CORRECTAMENTE: 
            id:${nuevoEmpleado.id}, \n
            nombre: ${nuevoEmpleado.nombre}, \n 
            Departamento: ${nuevoEmpleado.Departamento}, \n
            Salario: ${nuevoEmpleado.Salario}, \n
            Activo: ${nuevoEmpleado.Activo}, \n
            Habilidades: ${nuevoEmpleado.Habilidades}`)
    
}


function EliminarUltimo(empleado){
    const eliminarEmpleado = empleado.pop()

    if(eliminarEmpleado === 0){
        alert(`NO HAY EMPLEADOS PARA ELIMINAR`)
    }

    let resultados = `ELIMINASTE EL EMPLEADO:
     ${(eliminarEmpleado.id)}\n\n 
     ${(eliminarEmpleado.nombre)}\n
     ${(eliminarEmpleado.edad)}\n 
     ${(eliminarEmpleado.Departamento)}`;

    return resultados;
}


function buscarEmpleado(empleado){

    let continuar;

    do{
        let introduce = prompt(`INTRODUZCA SU ID AQUI`)
        
        let resultado = empleado.find(employet => employet.id == introduce);

        if(resultado){
            alert(`${resultado.id} \n ${resultado.nombre} \n ${resultado.Departamento} \n ${resultado.Salario}`)
        }else{alert(`ESTE EMPLEADO QUE INTRODUCES NO EXISTE O NO ESTA ENTRE LOS EMPLEADOS`)}
        
        
         continuar = prompt(`DESEAS CONTINUAR  YES OR NO?`)

 
    }while(continuar.toUpperCase() !== "NO")

    alert(`NO NECESITO BUSCAR EMPLEADO`)
   
}


function finderAparment(empleado){
    let continuar;
    let resultado = "";
    do{
        let introduceDepart = prompt(`INTRODUCE EL DEPARTAMENTO QUE BUSCAS`)

        let departamentos = empleado.map(mapear => mapear.Departamento == introduceDepart)
         resultado = departamentos.includes(true)
        if(resultado){
             alert(`ESTE DEPARTAMENTO EXISTE \n ${resultado}`)
        }else{
            alert(`ESTE DEPARTAMENTO NO EXISTE INTRODUCE UNO VALIDO`)
        }

         continuar = prompt(`DESEAS CONTINUAR YES OR NO`)
    }while(continuar.toUpperCase() !== "NO")
        
        alert(`PASE BUEN DIA!`)
        
}

function mostrarEmpleadosActivos(empleado){
    
        return(`LOS EMPLEADOS ACTIVOS SON:
            Nombre: ${empleado.id}\n
            Apellido: ${empleado.nombre}\n
            Edad: ${empleado.edad}\n
            Departamento: ${empleado.Departamento}\n
            ID: ${empleado.id}\n
            `)
   
}

function empleadosActivos(){
    let resultado;
    let filtro = "";

    filtro += empleados.filter(encontrar => encontrar.Activo === true)

    if(filtro.length > 0){
        for(const filtrosEmpleados of empleados){
        resultado += alert(`${mostrarEmpleadosActivos(filtrosEmpleados) }`)
    }
    }else{
        alert(`NO FUERON ENCONTRADO`)
    }
}

function cantidadEmpleados (empleado){
    let cantidadTotal = empleado.length;

    if(cantidadTotal > 0){
        alert(`LA CANTIDAD TOTAL DE EMPLEADOS ES: \n ${cantidadTotal} `)

    }else{
        alert(`NO HAY EMPLEADOS DISPONIBLES`)
    }
}


function chooseSalarioPromedio(empleado){

    if(empleado.length === 0){
        alert(`NO HAY EMPLEADOS DISPONIBLES`)
        return;
    }

    let listado = "";

    empleado.forEach((personal, index) =>{
        listado += (
           ` ${index + 1}. ${personal.nombre} - ${personal.id} \n` // esta parte va sumando uno por uno para darme el listado. ej: en la posicion uno pasa y se le suma 1 mas llega la posicion dos y asi me da el listado completo de los empleados
        )
    })

    let opcion;
    opcion = Number(prompt(`SELECCIONAR UN EMPLEADO PARA VER EL RESULTADO PROMEDIO \n ${listado}`))

    if(opcion === null){
        alert(`SU RESPUESTA ES NULA`)
    }

    const searchEmployet = empleado.find((search, index) => index === opcion - 1)

    if(!searchEmployet){
        alert(`NO FUE ENCONTRADO`)
    }

   const sumaSalario = empleado.reduce((acumulador, obtenido) => acumulador + searchEmployet.Salario, 0)

    const resultado = sumaSalario / empleado.length

    alert(`NOMBRE ${searchEmployet.nombre}\n CON UN ID ${searchEmployet.id}\n Y CON UN SALARIO PROMEDIO DE ${resultado.toFixed(2)}`)
}

function salarioMasAlto (empleado){
    let salarioMayor = 0;
    let empleadoMayor = null;

    for(let i = 0; i < empleado.length; i++){ //aqui estamos diciendo que la variable i va a inicializar en 0 y mientras i sea menor que i.leght se va a seguir recorriendo el arreglo mientras el indice sea menor que la cantidad de empleados  y ++ aumenta una posicion cada vez que termine hasta llegar a todas
        if(empleado[i].Salario > salarioMayor){
            alert(`EL SALARIO MAS ALTO PERTENECE A: ${empleadoMayor = empleado[i].nombre} Y CON UN SALARIO DE ${salarioMayor = empleado[i].Salario}`)
            
        }

      
    }

}


function choose(listaPrimario){
    while (true) {
    let listado = prompt("ELEGIR ALGUNAS DE ESTAS OPCIONES \n MOSTRAR EMPLEADOS = 1 \n AGREGAR ALGUN EMPLEADO NUEVO = 2 \n ELIMINAR EL ULTIMO EMPLEADO = 3  \n BUSCAR EMPLEADOS = 4 \n BUSCAR UN DEPARTAMENTO DETERMINADO = 5  \n  BUSCAR LOS EMPLEADOS ACTIVOS = 6 \n OBTENER LISTADO DE SALARIO PROMEDIO DE LOS EMPLEADOS = 7\n CANTIDAD TOTAL DE EMPLEADOS = 8 \n OBTENER EL SALARIO MAS ALTO = 9")
    switch(listado){
       case "1": mostrarEmpleados()
       break
       case "A": mostrarEmpleado(empleados)
       break
       case "2": agregarEmpleado(empleados)
       break;
       case "3": alert(EliminarUltimo(empleados))
       break;
       case "4": buscarEmpleado(empleados)
       break;
       case "5": finderAparment(empleados)
       break;
       case "6": empleadosActivos()
                 mostrarEmpleadosActivos(empleados)
       break;
       case "7": chooseSalarioPromedio(empleados)
       break;
       case"8": cantidadEmpleados(empleados)
       break;
       case"9":salarioMasAlto(empleados)
       
    }
}
}
choose()

