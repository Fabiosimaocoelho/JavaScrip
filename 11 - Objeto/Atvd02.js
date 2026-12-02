// Cadastra 7 alunos
// Nome
// Nota
// Tira a média das notas 
// Maior nota
// Menor nota
// Quantidades de alunos reprovados

const prompt = require("prompt-sync") ()
let alunos = []

//let quantidadeAlunos = Number(prompt("Quantidade alunos: "))

for (let i = 1; i <= 7; i++) {
    let nome = prompt("Digite o nome: ")
    let nota = Number (prompt("Digite a nota: "))

    let aluno = {nome, nota}
    alunos.push(aluno)

    console.log("----------------")

    
//for(let i = 1; i <= quantidadeNotas; i++) {
//    let nota = Number(prompt("Digite a nota: "))
//    soma += nota
//}

//let media = soma / quantidadeNotas
//console.log(`media foi de ${media.toFixed(2)}`)



}
// Pegando o primeiro valor
let menorNota = alunos[0].nota
let maiorNota = 0
let media;
let soma = 0;
let reprovado = 0;

for (let i = 0; i < alunos.length; i++) {
    // Maior nota
    if (alunos[i].nota > maiorNota) {
        maiorNota= alunos[i].nota
    }
    soma += alunos[i].nota

    // Reprovado
    if(alunos[i].nota < 6) {
        reprovado++
    }

    //Menor nota
    if (menorNota < alunos[i].nota) {
        menorNota = alunos[i].nota
    }
        
}

media = soma / alunos.length

console.log("Menor nota: "+menorNota)
console.log("Maior Nota: "+maiorNota)
console.log("Soma das notas: "+maiorNota)
console.log("Media: "+maiorNota)



