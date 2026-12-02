
//const prompt = require("prompt-sync")()

function SuperSomador(inicio, fim) {
    let soma = 0

    for (let i = inicio; i <= fim; i++) {
        soma += i
    }

    return soma
}

console.log(SuperSomador(1 , 6))


let nome = "ohleoC oamiS oibaF"

let nomeArr = nome.split("") // metodo de string
let reverse = nomeArr.reverse() // metodo de array
let juntar = reverse.join("") // metodo de array

console.log(juntar)