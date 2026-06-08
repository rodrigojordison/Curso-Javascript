// const alunos = ["João", "Maria"];
// alunos.push("Antônio");
// alunos.push("Robinho");
// alunos.push("Neymar");

// alunos.unshift('Rapariga')
// console.log(alunos);
// alunos[0] = 'Rodrigo'
// alunos[2] = 'Mayara'

// console.log(alunos[0])
// console.log(alunos[1])

//para adicionar diretamente no array apenas colocar o nome do array, informar o indice e atribuir
//o valor desejado.

//para saber o tamanho do array colocamos a propriedade lenght
// console.log(alunos.length)

//Quando não sabemos o tamanho do array, usamos o elemento push, adiciona no final
// alunos.push('Antônio')

//para adicionar no começo do array usamos o unshift
// alunos.unshift('Antônio')
// console.log(alunos)

//para remover elementos no array, usamos o pop, remove o último elemento do array
// alunos.pop()

//para remover do inicio usamos shift
// alunos.shift()

//para deletar usamos o delete, mas deixa o array deletado vazio
// delete alunos [2]

// console.log(alunos.slice(0, 2)) //para mostrar apenas os elementos do indice 0 e 1

// // para saber se o array é um array usamos o instanceof
// console.log(alunos instanceof Array) //true

const numero = [25,45,30,7,8,9,21]
console.log(numero)
numero.push(100)
console.log(numero)
numero.unshift(2)
console.log(numero)

numero.pop()
console.log(numero)

delete numero[2]
console.log(numero)