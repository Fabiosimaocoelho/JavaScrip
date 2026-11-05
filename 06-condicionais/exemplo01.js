// CONDICAO SIMPLES - QUANDO SE TEM APENAS UMA CONDICAO
let idade = 25

if (idade >= 18) {
    console.log("Voce pode dirigir")
}
console.log("**************")

let possuiIngresso = "sim"

if (idade >= 18 && possuiIngresso === "sim") {
    console.log("Voce está liberado, pode entrar")
}
console.log("**************")

let clienteVip = "Sim"
let valorCompra = 200

if (clienteVip === "Sim"  || valorCompra > 200) {
    console.log("Voce tem desconto!")
}

console.log("Fim da festa, todos liberados")
