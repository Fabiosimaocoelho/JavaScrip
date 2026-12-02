// 1 - Pergunte quantas viagens serao registradas
// 2 - Utilize for para repetir a solicitacao dos dados
// 3 - Em cada viagem, solicite a quantidade de km percorrido
// 4 - Solicite a quantidde de litro de combistivel consumido
// 5 - Calcule o consumo de cada viagem (km divididos pelos litros)
// 6 - Acumule os consumos para calcular a media
// 7 - Apresente o consumo medio final

// Exemplo
// Quantas viagens deseja registrar? 3
// Quilometros percorridos na viagem: 100
// Litros consumidos na viagem: 10
// console.log(=============================)

const prompt = require("prompt-sync")()

let viagens = Number(prompt("Quantas viagens deseja registrar: "))
let soma = 0


for(let i = 1; i <= viagens; i++) {
    let km = Number(prompt("Digite a kilometragem? "))

    let litros = Number(prompt("Litros consumidos na viagem? "))

    let calculo = km / litros

    soma += calculo

}

let media = soma / viagens
console.log(`Litros consumidos na viagem ${media.toFixed(2)} km/l`)
