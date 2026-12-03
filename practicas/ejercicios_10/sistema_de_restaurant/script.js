

// 1. Dataset de comandas entrantes durante el turno de la cena
const pedidosCocina = [
  { id: 101, mesa: 4, plato: "Pasta Carbonara", categoria: "fuerte", tiempoPreparacion: 18, alergias: ["nueces"], vip: true },
  { id: 102, mesa: -1, plato: "Ensalada César", categoria: "entrada", tiempoPreparacion: 8, alergias: [], vip: false }, // Inválido (mesa <= 0)
  { id: 103, mesa: 2, plato: "Bruschetta", categoria: "entrada", tiempoPreparacion: 10, alergias: [], vip: false },
  { id: 104, mesa: 7, plato: "Solomillo al Vino", categoria: "fuerte", tiempoPreparacion: 25, alergias: [], vip: false },
  { id: 105, mesa: 5, plato: "Tiramisú", categoria: "postre", tiempoPreparacion: 6, alergias: ["lactosa"], vip: true },
  { id: 106, mesa: 3, plato: "", categoria: "fuerte", tiempoPreparacion: 15, alergias: [], vip: false }, // Inválido (sin plato)
  { id: 107, mesa: 1, plato: "Carpaccio de Res", categoria: "entrada", tiempoPreparacion: 12, alergias: [], vip: true },
  { id: 108, mesa: 8, plato: "Volcán de Chocolate", categoria: "postre", tiempoPreparacion: 14, alergias: [], vip: false },
  // Descomenta la siguiente línea para probar la parada de emergencia con break:
  // { id: 109, mesa: 9, plato: "Pad Thai Especial", categoria: "fuerte", tiempoPreparacion: 20, alergias: ["mani"], vip: true },
  { id: 110, mesa: 6, plato: "Risotto de Setas", categoria: "fuerte", tiempoPreparacion: 22, alergias: [], vip: true }
];

const ALERGENOS_PROHIBIDOS = ["mani", "mariscos_crudos"];
const CATEGORIAS_VALIDAS = ["entrada", "fuerte", "postre"];

function esPedidoValido (pedido){
    return( 
        pedido && 
        typeof pedido.plato === "string" && pedido.plato.trim() !== "" && 
        typeof pedido.plato === "Number" && pedido.mesa > 0 &&
        typeof pedido.tiempoPreparacion === "Number" && pedido.tiempoPreparacion > 0 &&
        CATEGORIAS_VALIDAS.include(pedido.categoria) && Array.isArray(pedido.alergias)
    
    );

}

function getionarCocina (pedido){
    let descartado = 0;
    let completados = 0;
    let totalVIP = 0;
    let tiempoTotalGlobar = 0;
    let emergenciaDetectetada = null;

    for(const pedidos of pedido){
        // Requisito 1: Descartar con continue pedidos inválidos o incompletos
       if(!esPedidoValido(pedidos)){
        descartado++
        continue
       }
    }
    
}

// luego que haga el for voy a poner 