
const registros = [
  { usuario: "ramerlin", accion: "login", estado: 200, duracion: 350 },
  { usuario: "elena_dev", accion: "get_perfil", estado: 201, duracion: 120 },
  { usuario: "carlos88", accion: "subir_archivo", estado: 500, duracion: 1450 },
  { usuario: "ana_g", accion: "borrar_post", estado: 403, duracion: 85 },
  { usuario: "ramerlin", accion: "actualizar_datos", estado: 204, duracion: 210 },
  { usuario: "luis_m", accion: "buscar", estado: 404, duracion: 95 },
  { usuario: "carlos88", accion: "login", estado: 401, duracion: 180 }
];

function registrosExitosos(listasRegistros){

    let contador = 0;
    
    for(const estadosExcentes of registros){

        if(estadosExcentes.estado <= 299){
            contador++;
        }
    }
    return contador;
}


function estadosErrores(listasRegistros){
    
    return listasRegistros.filter(firtrado => firtrado.estado >= 400);
}

function calcularDuracion(listasRegistros){
    
    if(listasRegistros.lenght == 0){
        return 0 
    }
        let resultado = listasRegistros.reduce((acumulador , registro) => acumulador + registro.duracion,0)
        return Number(resultado / listasRegistros.lenght)
    }

    function obtenerUsuariosErrores(listasRegistros){
        
        let errore = estadosErrores(listasRegistros);
        const usuarios = errore.map(registros => registros.usuario)
        
        return[...new Set(usuarios)]//investigar
        
    }

    function ordenarDuracion(listasRegistros){
        return [...listasRegistros].sort((a,b) => b.duracion - a.duracion) //investigar
    }
    
    function inspeccionarRegistro(registros){
        if(!registros){ //esto significa si no
            alert(`REGISTRO NO VALIDO`)
            return;
        }
        
        for(const clave in registros){
            console.log(`${clave}:${registros[clave]}`)
        }
    }
    alert(`REGISTROS EXITOSOS ${registrosExitosos(registros)}`)
    alert(`LISTAS DE REGISTROS ES: ${estadosErrores(registros)}`)
    alert(`LISTAS DE REGISTROS ES: ${calcularDuracion(registros)}`)
    alert(`LISTAS DE REGISTROS ES: ${obtenerUsuariosErrores(registros)}`)
    alert(`LISTAS DE REGISTROS ES: ${ordenarDuracion(registros)}`)
    alert(`LISTAS DE REGISTROS ES: ${inspeccionarRegistro(registros)}`)