// Perguntar se quer (+-/*)
//Para cada operacao uma funcao
// Cada funcao com dois parametros
// Depois da escolha do usuario, perguntar dois valores
// Valores que o usuario perguntou, passa como argumento

const prompt = require("prompt-sync") ()

function soma(a , b){
    return a + b
}

function sub (a , b) {
    return a - b
}

function multi(a , b) {
    return a * b
}

function div(a , b) {
    return a / b
}

let valor1 = Number(prompt(" Primeiro Valor: "))
let valor2 = Number(prompt(" Segundo Valor: "))

console.log("=== Opacoes ===")

console.log("1 - +")
console.log("2 - -")
console.log("3 - *")
console.log("4 - /")

let opcao = Number(prompt(" Digite uma opcao acima: "))

switch (opcao){
    case 1:
        let somar = soma(valor1, valor2)
        console.log("A soma dos valores é: " + somar)
        break;
    case 2:
        let subtrair = sub(valor1, valor2)
        console.log("A subtracao dos valores é: " + subtrair)
        break;
    case 3:
        let multiplicar = multi(valor1, valor2)
        console.log("A multiplicacao dos valores é: " + multiplicar)
        break;
    case 4:
        let dividir = div(valor1, valor2)
        console.log("A divisao dos valores é: " + dividir)
        break;
    default:
        console.log("Opcao invalida")
}