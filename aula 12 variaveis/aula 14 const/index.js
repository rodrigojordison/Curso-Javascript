// Não podemos criar variáveis const com palavras reservadas
// const precisam ter nomes significativos
// Não pode começar o nome de uma const com um número
// Não podem conter espaços ou traços
// Utilizamos camelCase
// As variáveis são case-sensitive
// NÃO UTILIZE VAR, UTILIZE LET OU CONST
//const não pode ser redeclarada
//const tem que ser inicializada
//const tem escopo de bloco

const primeiroNumero = 5;
const segundoNumero = 10;
const resultado = primeiroNumero * segundoNumero;
const resultadoDuplicado = resultado * 2;
let resultadoTriplicado = resultado * 3;
resultadoTriplicado = resultadoTriplicado + 5;

console.log(resultado);
console.log(resultadoDuplicado);
console.log(resultadoTriplicado);

console.log (typeof primeiroNumero);
console.log (typeof segundoNumero);
console.log (typeof resultado);
console.log (typeof resultadoDuplicado);
console.log (typeof resultadoTriplicado);

