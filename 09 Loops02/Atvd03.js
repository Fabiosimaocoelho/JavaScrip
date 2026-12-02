// Atividade 59

const prompt = require("prompt-sync")()

let maiorIdade = 0
let qtdHomens = 0
let mulherJovem = 0
let soma = 0
let mediaHomens = 0
let continuar = true

while (continuar) {
    let idade = Number(prompt("Digite a idade:"))
    let sexo = prompt("Seu sexo: ").toLowerCase()

    // Verificacoes do homens
    if (sexo === "m"){
        soma +- idade
        qtdHomens++
    }else if (sexo === "f") {
        if(mulherJovem === 0 || idade < mulherJovem) {
            mulherJovem = idade
        }
    }
    
    // Maior idade
    if(idade > maiorIdade){
        maiorIdade = idade

    }
    let resposta = prompt("Voce deseja continuar? s/n ").toLowerCase()
    if(resposta === "n") {
        continuar = false
    }

    console.log("=========================")
}



mediaHomens = soma / qtdHomens
console.log("Amaior idade:"+maiorIdade)
console.log("A mulher mais jovem tem:"+mulherJovem)
console.log("A media de idade dos homes é: "+mediaHomens)
console.log("Tem" + qtdHomens + "homens")