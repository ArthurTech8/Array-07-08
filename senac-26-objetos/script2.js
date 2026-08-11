//METÓDOS DE ARRAY
function init() {
    console.log("script 2")
    if (0 == 0) {
        return true
    }
    if (0 < 10) {

    }
}
init()
//par de chave : valor
const produto = {
    name: "Geladeira",
    preco: 2000,
    desconto: true
}
// FOR IN -> PARA OBJETOS
// chave in objeto
for (const key in produto) {
    // console.log(key, 'chave')
    // console.log(produto[key])
    // console.log(produto['name'])
}
const lista = [1, 2, 3, 5, 6, 90, 563, 3213, 6]
// FOR OF -> PARA LISTAS
for (const item of lista) {
    // const item = lista[i]
    // console.log(item)
}
function callback(item) {
    console.log(item)
}
// console.log([1, 2, 3, 4, 5, 6])
function multiplicaIndex(lista = []) {
    // const resultado = lista.map(callback)
    //MAP - SEMPRE RETORNA UM NOVO ARRAY, DO MESMO TAMANHO
    //EXCECUTA A CALLBACK PRA CADA ITEM DO ARRAY
    const resultado = lista.map((item, index) => {
        console.log(item, 'item')
        if (index == 2) {
            return item * index
        }
        else {
            return item
        }
    })
    console.log(resultado, 'resultado do map')
}
// multiplicaIndex([1, 2, 3, 4, 5, 6])
function reverteArray(lista = []) {
    return lista.reverse()
}
const res = reverteArray(["A", "B", 3])
// console.log(res, 'res do reverse')


//FILTER -> RECEBE UMA CALLBACK QUE EXECUTA EM CADA ITEM DO ARRAY
// SEMPRE DEVOLVE UM ARRAY -> SE NINGUEM PASSAR NA CONDIÇÃO -> []
function filtroArray(lista = []) {
    return lista.filter((item) => {
        if (item[0].toLowerCase() == 'a') {
            return item
        }
        // return item[0].toLowerCase() == 'a'
        //"a".toLowerCase()
    })
}
const filtro = filtroArray(["abacaxi", 'melancia', 'abobora'])
// console.log(filtro, 'filtro')

//REDUCE - DEVOLVE O ARRAY PARA UM UNICO VALOR 
//  NORMALMENTE PRA SOMA DE NUMEROS
function calculoTotal(lista = []) {

    return lista.reduce((prev, next) => {
        return prev += next
    }, 0)

}
const total = calculoTotal([1, 300, 500, 20])
// console.log(total, 'total')

//FIND
// EXECUTA A CALLBACK E RETORNA O PRIMEIRO ITEM QUE ATENDE A CONDIÇÃO 
function findItem(lista = []) {

    let findItem = lista.find((item) => {
        if (item[0].toLowerCase() == "a") {
            item = "Alex"
            return item
        }
    })
    // console.log(findItem, 'dentro da minha funcao')
    // findItem = "alex"
    return findItem


}
const listaNomes = ["abacaxi", 'morango', 'amora']
const findLetraA = findItem(listaNomes)
// console.log(findLetraA, 'letra A')
// console.log(listaNomes, 'lista nova')

//FINDINDEX 
//EXECUTA A CALLBACK E RETORNA O INDEX DO PRIMEIRO ITEM QUE ATENDE A CONDIÇÃO
// SE NÃO ENCONTRAR ELE RETORNA -1
function findItemIndex(lista = []) {

    return lista.findIndex((item) => {
        return item[0].toLowerCase() == "a"
    })

}
const findLetraIndex = findItemIndex(['bacaxi', 'amorango', 'caju'])
// console.log(findLetraIndex, 'letra index')

//TRANSFORMA STRING EM ARRAY - SPLIT()
//TRANSFORMAR ARRAY EM STRING - JOIN()
const nome = "Anderson Keller"
// console.log(nome, 'original')
const nomelista = nome.split(" ")
// console.log(nomelista)
const nomeTexto = nomelista.join(" ")
// console.log(nomeTexto, 'nome textto')

//SPLICE REMOVE UM ITEM DO ARRAY, MODIFICANDO O ARRAY ORIGINAL
//RECEBE O INDEX INICIAL E QUANTOS ELEMENTOS
const frutas = ['abacaxi', 'morango', 'caju']
function sliceArray(lista = []) {
    const index = lista.findIndex((item) => {
        return item[0].toLowerCase() == "a"
    })
    if (index != -1) {
        frutas.splice(index, 1)
    }
}
sliceArray(frutas)
console.log(frutas, 'frutas')