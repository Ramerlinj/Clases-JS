const jugador = {

    Nombre: "superwomen",
    ataque: 10,
    defensa: 20,
    vida: 100,
    vidaMaxima: 100
}

const enemigo = {
    Nombre: "superman",
    ataque: 10,
    defensa: 20,
    vida: 100,
    vidaMaxima: 100,
    probavilidadEsquivar: 0.3
}

alert(`Empezo el jugo del ${jugador.Nombre} VS el enemigo ${enemigo.Nombre}`)

let guardarTurnos = 1;

while(jugador && enemigo > 0){

    if(guardarTurnos %3 == 0){
        const vidaAnterior = jugador.vida;
        jugador.vida = Math.min(vidaMaxima, vida + 10)
        alert(`Jugador ${jugador} recupero ${jugador.vida - vidaAnterior} vida`)
    }

    const acciones = [ //lista dentros objectso
        {atacantes : jugador, defesor: enemigo},
        {defensor: jugador, atacantes: enemigo}
    ]

    for(let i = 0; i < acciones.length; i++){
        
    }
}
alert(`End of game`)