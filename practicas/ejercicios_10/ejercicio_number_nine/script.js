const biblioteca = [
    {
        id: 1,
        titulo: "Clean Code",
        autor: "Robert C. Martin",
        categoria: "Programacion",
        disponible: true,
        prestamos: 0
    },
    {
        id: 2,
        titulo: "Habitos Atomicos",
        autor: "James Clear",
        categoria: "Desarrollo personal",
        disponible: false,
        prestamos: 3
    },
    {
        id: 3,
        titulo: "El Arte de la Guerra",
        autor: "Sun Tzu",
        categoria: "Estrategia",
        disponible: true,
        prestamos: 5
    },
    {
        id: 4,
        titulo: "Padre Rico, Padre Pobre",
        autor: "Robert Kiyosaki",
        categoria: "Finanzas",
        disponible: false,
        prestamos: 7
    },
    {
        id: 5,
        titulo: "Cien Anos de Soledad",
        autor: "Gabriel Garcia Marquez",
        categoria: "Literatura",
        disponible: true,
        prestamos: 2
    },
    {
        id: 6,
        titulo: "Python Crash Course",
        autor: "Eric Matthes",
        categoria: "Programacion",
        disponible: true,
        prestamos: 4
    },
    {
        id: 7,
        titulo: "Los 7 Habitos de la Gente Altamente Efectiva",
        autor: "Stephen Covey",
        categoria: "Desarrollo personal",
        disponible: false,
        prestamos: 6
    },
    {
        id: 8,
        titulo: "1984",
        autor: "George Orwell",
        categoria: "Ciencia ficcion",
        disponible: true,
        prestamos: 8
    },
    {
        id: 9,
        titulo: "El Codigo Da Vinci",
        autor: "Dan Brown",
        categoria: "Misterio",
        disponible: false,
        prestamos: 4
    },
    {
        id: 10,
        titulo: "Introduccion a los Algoritmos",
        autor: "Thomas H. Cormen",
        categoria: "Programacion",
        disponible: true,
        prestamos: 1
    }
];

function recorrerBibliotecas(listaLibros){
   for(const libros of listaLibros){
    console.log(libros)
   }
}

recorrerBibliotecas(biblioteca)

let libroBuscar = "Clean Code";

function buscarLibro(listaLibros , libroBuscar){
    let buscar = listaLibros.find(encontrado => encontrado.titulo === libroBuscar)
    console.log("ESTO ES ", buscar)
    if(!buscar){
        console.log(`NO SE ENCUENTRA`)
    }
    console.log(buscar.titulo)
    console.log(buscar.autor)
    console.log(buscar.categoria)
    console.log(buscar.id)

   let busqueda = buscar.disponible ? "ESTA DISPONOBLE":"HA SIDO PRESTADO" 
   console.log(busqueda)
}

buscarLibro(biblioteca , libroBuscar)