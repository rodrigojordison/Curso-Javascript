// function saudacao(nome) {
//     return `Bom dia, ${nome}!`;
// }

// const variavel = saudacao('João');
// console.log(variavel);

//tudo que está abaixo do return não é executado
//tudo que tiver dentro do escopo da função, só pode ser acessado dentro da função



function soma(x= 1, y= 1) {
    const resultado = x + y
    return resultado
}
const resultado = soma()
console.log(resultado)

const raiz = function (n) {
    return n ** 0.5
}

console.log(raiz(9))

//arrow function
const potencia = (base, expoente) => {
    return base ** expoente
}
console.log(potencia(2, 3))


const potencia = (base, expoente) => {
  return base ** expoente
}
console.log(potencia(2, 3))