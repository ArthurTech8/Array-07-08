console.log("rodou")
//OBJETOS
// const produto = "geladeira"
const valor = 2800
// const produto2 = "fogão"
const valor2 = 1000
//decalrando objeto
const tipoProduto = {
    nome: "Eletro doméstivo",
    cores: ['branco', 'azul', 'preto']
}
const produto = {
    nome: "geladeira",
    valor: 2000,
    cor: "Branco",
    ano_fabricacao: 2012,
    desconto: 10
}
const produto2 = {
    nome: "fogao",
    valor: 1000,
    cor: "Branco",
    ano_fabricacao: 2012,
    desconto: 5
}
const produto3 = { ...produto }
// é o mesmo que
// const produto3 = {
//     nome: "geladeira",
//     valor: 2000,
//     cor: "Branco",
//     ano_fabricacao: 2012,
//     desconto: 10,
const produto4 = {
    nome: "geladeira",
    valor: 2000,
    cor: "Branco",
    ano_fabricacao: 2012,
    desconto: 10,
    tipo: tipoProduto
}
const produto5 = {
    nome: "fogão",
    valor: 1200,
    cor: "Branco",
    ano_fabricacao: 2012,
    desconto: 10,
    tipo: tipoProduto
}
// console.log(produto, 'produto', produto2)
// console.log(produto.nome)
const produtos = [produto, produto2]
for (let i = 0; i < produtos.length; i++) {
    const produto = produtos[i] // no index 0 é a geladeira, no 1 é o fogão
    const valor_final = produto.valor - (produto.valor * produto.desconto / 100)
    //console.log(i, produto.nome, valor_final, 'valor com desconto')
}
// }
// produto3 = "Mesa"
produto3.nome = "Mesa"
// produto3.teste = prompt("teste")
// produto3.prompt("asd")
// console.log(produto3, produto, 'objetos')
produto.tipo = tipoProduto
console.log(produto4, produto5, produto)
console.log(produto4.tipo.teste, 'tipo 4')
//TRANSFORMA OBJETO EM JSON
const objJson = JSON.stringify(produto4)
console.log(objJson, 'json')
//TRANSFORMA JSON EM OBJETO
const objetoReal = JSON.parse(objJson)
console.log(objetoReal, 'objeto de novo')