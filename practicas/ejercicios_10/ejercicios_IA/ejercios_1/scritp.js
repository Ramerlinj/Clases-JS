const cumpleanos = [
    {
        nombre: "Luis",
        edad: 18,
        diaCumpleanos: 30,
        mes: "octubre"
    },
    {
        nombre: "Alex",
        edad: 34,
        diaCumpleanos: 27,
        mes: "Agosto"
    },
    {
        nombre: "Ramerlin",
        edad: 18,
        diaCumpleanos: 25,
        mes: "Abril"
    },
    {
        nombre: "Rosse Allison",
        edad: 4,
        diaCumpleanos: 3,
        mes: "Mayo"
    }
]

function listaCompleta(listaCumpleanos){

    for(const iterarCumples of cumpleanos){
        if(iterarCumples){
            console.log(iterarCumples)
        }else{
            console.log("cumpleanos no existe")
        }
    }

}

listaCompleta(cumpleanos)

function dateDayCumpleano(listaCumpleanos){
    const obtenerDay = listaCumpleanos.map(obtenido => obtenido.diaCumpleanos)
    console.log(obtenerDay)
}

dateDayCumpleano(cumpleanos)

function getName(listaCumpleanos){

    let imfomation = listaCumpleanos.find(lista => lista.nombre == "Rosse Allison") 
    if(imfomation){
        console.log(imfomation)
    }else{
        console.log("NO HEMOS OBTENIDO NADA")
    }
    console.log()
}

getName(cumpleanos)