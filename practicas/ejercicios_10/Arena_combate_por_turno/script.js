const jugador = {

    Nombre: "superwomen",
    ataque: 30,
    defensa: 20,
    vida: 100,
    vidaMaxima: 100
}

const enemigo = {
    Nombre: "superman",
    ataque: 30,
    defensa: 20,
    vida: 100,
    vidaMaxima: 100,
    probavilidadEsquivar: 0.3
}

alert(`Empezo el jugo del ${jugador.Nombre} VS el enemigo ${enemigo.Nombre}`)

let guardarTurnos = 1;

while(jugador.vida > 0 && enemigo.vida > 0){

    if(guardarTurnos %3 === 0){
        const vidaAnterior = jugador.vida;
        jugador.vida = Math.min(jugador.vidaMaxima, jugador.vida + 10)
        alert(`Jugador ${jugador.Nombre} recupero ${jugador.vida - vidaAnterior} vida`)
    }
    
    if(jugador.vida <= 0 || enemigo.vida <= 0){
        break;
    }
    
    const acciones = [ //lista dentros objectso
        {atacante : jugador, defensor: enemigo},
        {defensor: jugador, atacante: enemigo}
    ]
    
    for(let i = 0; i < acciones.length; i++){ // aqui solamente estamos accediendo a los atributos y lenght estamos utilizandola aqui para obtener la cantidad de elementos que eesta dentro de conts

        const{atacante, defensor} = acciones[i]
        // const atacante = acciones[i].atacante;
        // const defensor = acciones[i].defensor;

        //conprobar si el enemigo esquiva
        if(defensor === enemigo && Math.random() < enemigo.probavilidadEsquivar){
            alert(`${atacante.Nombre} esquivo al ${defensor.Nombre}`)
            continue; // aqui estamos saltando al siguiente
        }

        //calcular daños

        const danio = Math.max(0, atacante.ataque - defensor.defensa);// utilizamos max evitando calculos negativos
        alert(`resto${atacante.ataque} y ${defensor.defensa} y resto ${danio} `)
        //descuento de vidas
        defensor.vida = Math.max(0, defensor.vida - danio)

        alert(`${atacante.Nombre} ataco a ${defensor.Nombre} y causo ${danio} de daños. Vidas restantes ${defensor.vida}`)

        //comprobar si alguien perdio

        if(defensor.vida <= 0){
            alert(`${defensor.Nombre} ha sido derrotado`)
            break;
        }

        if(enemigo.vida <= 0 || defensor.vida <= 0){
            break;
        }
    }
    guardarTurnos ++;

}
alert(`End of game`)

if(enemigo.vida > 0){
    alert(`gano ${enemigo.Nombre}`)
}else{
    alert(`gano ${jugador.Nombre} y derroto a ${enemigo.Nombre}`)
}