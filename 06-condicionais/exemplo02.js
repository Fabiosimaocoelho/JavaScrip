// CONDICAO COMPOSTA
let idade = 18

if (idade >= 18) {
    console.log("Voce pode dirigir")
}else {
    console.log("Nao pode idirigir")
}

console.log("Todos liberados para dirigir")

let clienteVip = true
let valorCompra = 195

if(clienteVip || valorCompra > 190) {
    console.log("Voce possui desconto")
}else {
    console.log("Voce nao possui desconto")
}
console.log("Desconto não concedido")

let compra = 180

if (compra >= 200) {
    console.log("Frete gratis")
}else if (compra >= 100) {
    console.log("Frete com desconto")
}else if (compra >= 50) {
    console.log("Frete normal")
}else {
    console.log("O valor da compra nao esta liberado")
}

let n1 = 7
let n2 = 5
let n3 = 4
let media = (n1 + n2 + n3) / 3
if (media >= 6) {
    console.log("Sua media foi de " + media + "- Aprovado")
} else if (media >= 5 && media <= 5.9) {
    console.log("Sua media foi de " + media + "- Recuperação")
} else {
    console.log("Sua media foi de " + media + "- Reprovado")
}