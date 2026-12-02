// Array de objetos (comuns)

    const produtos = [
        {nome: "Notebook Acer", preco: 3900, garantia: "1 ano"},
        {nome: "Xiami", preco: 2500, garantia: "6 meses"},
        {nome: "Tv philco, 43 polegadas", preco: 3900, garantia: "2 anos"},
    ]
    let somaPrecos = 0

    // loop para percorrer o array
    for (let i = 0; i < produtos.length; i++) {
        // pegando todos os precos
        let preco = produtos[i].preco
        somaPrecos += preco
    }

    console.log("A soma total dos produtos: R$"+somaPrecos)