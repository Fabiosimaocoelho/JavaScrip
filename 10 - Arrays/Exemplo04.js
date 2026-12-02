//Exemplo sorteio

let alunos = [
    "Adriano",
    "Alexandre",
    "Bernado",
    "Dani",
    "Dudu",
    "Fabio",
    "João Arthur",
    "João Pedro",
    "Nadine"
]

//console.log(alunos[6])

//Criando um nomero aleatorio
let aleatorio = Math.floor(Math.random() * alunos.length)

// Mostrando a pessoa aleatoria
console.log(alunos[aleatorio])