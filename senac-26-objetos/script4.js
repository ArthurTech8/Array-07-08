const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const dobro = numeros.map(numero => numero * 2);

console.log(dobro, 'dobro do map')

const quadruplo = numeros.map((numero) => {
    return numero * 4
})

console.log(quadruplo, 'quadruplo do map') 

const soma = numeros.reduce((acumuladora, atual) => {
    const total = acumuladora + atual
    return total
}, 0)

console .log(soma, 'soma do reduce')

const pares = numeros.filter((numero) => {
    return numero % 2 === 0
})

console.log(pares, "pares do filter")
