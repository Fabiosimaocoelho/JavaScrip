// Interagindo com o usuario
const prompt = require('prompt-sync')()
let usuarios = []


for (let i = 1; i <= 5; i++) {
    let usuario = prompt("Digite o nome do usuario: ")
    usuarios.push(usuario)
}

console.log(" ==== USUARIOS CADASTRO ====")
for (let i= 0; i < usuarios.length; i++) {
    console.log(usuarios[i])
}
