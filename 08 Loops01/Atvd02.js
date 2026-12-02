// Crie um algoritimo que leia a idade de 5 pessoas, mostrando no final
// a) Qual a media de idade
// b) Quantas pessoas tem mais de 18 anos
// c) Quantas pessoas tem menos de 5 anos 
// d) Qual a maior idade 


const prompt = require("prompt-sync")()

let idade = Number(prompt("Quantas pessoas: "))
let mediaidade;
let maioridade = 0
let maior18 = 0
let menor5 = 0
let somatotal = 0

for (let i = 1; i <= 7; i++) {
    let idade = Number(prompt("Digite a idade? "))

    if (idade >= 18) {
        maior18++
    }
    if (idade < 5) {
        menor5++
    }
    if (idade > maioridade) {
        maioridade = idade
    }
    somatotal += idade
}
mediaidade = somatotal / 7
console.log(mediaidade)
console.log(maior18)
console.log(menor5)
console.log(maioridade)
