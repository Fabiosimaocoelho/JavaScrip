// Atividade 02
// 01 - Cadastre 10 idades
// 02 - Pegue a maior idade
// 03 - Pegue a menor idade
// 04 - Media das idades

const prompt = require("prompt-sync")()

let idades = []
let soma = 0
let media;
let maiorIdade = 0


//let idade = Number(prompt("Quantas idades: "))

for (let i = 1; i <= 10; i++) {
    let idade = Number(prompt("Digite a idade? "))
    idades.push (idade)

}

let menoridade = idades[0]

for(let i = 0; i< idades.length; i++) {
    soma += idades[i]
    if(idades[i] > maiorIdade) {
        maiorIdade = idades[i]
    }

    if(menoridade > idades[i]) {
        menoridade = idades[i]
    }    
  
    
//    console.log(idade[i])
}

media = soma / idades.length

//let menorIdade = idades[0]


//    if (idade >= 18) {
//        maior18++
//    }
//    if (idade < 5) {
//        menor5++
//    }
//    if (idade > maioridade) {
//       maiorIdade = idade
//    }
//    somatotal += idade
//}
//mediaidade = somatotal / 10
console.log("a media de idade é: "+media)
console.log("a maior idade é: "+ maiorIdade)
console.log("a menos idade é: "+ menoridade)
//console.log(maioridade)

//let menorIdade = idades[0]
