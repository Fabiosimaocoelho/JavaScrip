const prompt = require('prompt-sync')()

let opcao = prompt("Digite a opcao abaixo: ")

switch(opcao) {
    case "1":
        for (let i = 0; i <= 10; i++) {
            console.log(i)
        }
        break
    case "2":
        for(let i = 0; i <= 20; i++) {
            console.log(i)
        }
        break
    case "3": 
        for(let i = 0; i <= 30; i++) {
            console.log(i)
        }
        break
    default:
        console.log("Valor invalido")
}