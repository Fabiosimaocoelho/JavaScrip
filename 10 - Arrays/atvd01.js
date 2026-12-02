// Cadastro de aluno

const prompt = require('prompt-sync')()
let alunos = []

let quantidadeAlunos = Number(prompt("Quantos alunos serão cadastrados: "))


for (let i = 1; i <= quantidadeAlunos; i++) {
    let aluno = prompt("Digite o nome do usuario: ")
    alunos.push(aluno)
}

console.log(" ==== ALUNOS CADASTRO ====")
for (let i= 0; i < alunos.length; i++) {
    console.log(alunos[i])
}
let aluno = Math.floor(Math.random() * alunos.length)

//console.log(alunos[alunos])
console.log("Da lista, o aluno sorteado foi:"+alunos[aluno])