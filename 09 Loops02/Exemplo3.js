// While com FLAG
const prompt = require("prompt-sync")()
let continuar = true

while(continuar) {
    let resposta = prompt("Deseja continuar? ")
    if(resposta === "N" || resposta === 'N') {
        continuar = false
    }  
}

console.log("Encerrado!")