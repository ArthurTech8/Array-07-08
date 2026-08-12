// import { produtos } from "./data.js"
// console.log('script 3', produtos)

// // EXERCICIOS ITEM

// function promocao(lista = []) {
//     return lista.filter((item) => {
//         return item.promocao
//     })
// }
// const res = promocao(produtos)
// console.log(res, 'res do filter')


// function desconto(lista = []) {

//     const desProduto = lista.map((item) => {
//         if (item.promocao) {
//             item.preco = item.preco - (item.preco* 0.3)
//         }
//         return item
//     })
//     return desProduto
// }

// console.log(desconto(produtos), 'res do desconto')


// // CRIE UMA FUNÇÃO QUE RECEBA UM PARAMETRO (COR), RETORNE TODOS ITEMS QUE TEM ESSA COR DISPONIVEL

// const filtrarPorCor = (cor) => {
//     const produtosFiltrados = produtos.filter((produto) => {
        
//         return produto.cores.includes(cor)
//     });
//     return produtosFiltrados.map((produto) => {
//         return {
//             nome: produto.nome,
          
//             cores: produto.cores
//         }
//     })
// }

// console.log(filtrarPorCor("dourado")) // Retorna todos os produtos que possuem a cor "dourado"

// // 4- CRIE UMA FUNCÃO QUE RECEBA UM PARAMETRO (TEXTO), RETORNE TODOS ITEMS QUE POSSUEM NO NOME ESSE TEXTO
// //     EXEMPLO - "G" -> [{NOME:"GELADEIRA"}]
// //     EXEMPLO - "lar" -> [{NOME:"CELULAR"}]
// //     EXEMPLO - "" -> [TODOS PRODUTOS]

// function buscarPorNome(texto, lista = []) {
//     console.log(texto, 'texto')
//     return lista.filter((item) => {
//         return item.nome.toLowerCase().includes(texto.toLowerCase());
//     });
// }
// console.log(buscarPorNome("GE", produtos)); // Retorna todos os produtos que possuem "G" no nome

// console.log(buscarPorNome("lar", produtos)); // Retorna todos os produtos que possuem "lar" no nome

// console.log(buscarPorNome("", produtos)); // Retorna todos os produtos, pois o texto está vazio   