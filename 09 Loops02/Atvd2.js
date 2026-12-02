const prompt = require("prompt-sync")()
let continuar = true
let somatotal = 0

while (continuar) {
    let numero = Number(prompt("Digite um número:"))
    if (numero === 1111) {
        continuar = false
    }else {
        somatotal += numero
    }
}
console.log("A soma total dos números digitados é: " + somatotal)