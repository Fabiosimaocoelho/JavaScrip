const prompt = require("prompt-sync") ()
let produtos = []

for (let i = 1; i <= 3; i++) {
    let nome = prompt("Digite o nome: ")
    let preco = Number(prompt("Digite o preco: "))
    let descricao = prompt("Digite a descricao: ")

    let produto = {
        nome,
        preco,
        descricao

    }

    produtos.push(produto)
    console.log("-----------------")
}
let somaPreco = 0

for(let i = 0; i < produtos.length; i++){
    console.log(produtos[i])

    let preco = produtos[i].preco
    somaPreco += preco
}

console.log("A soma total dos produtos: R$"+somaPreco)