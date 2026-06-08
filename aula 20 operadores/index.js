/**
 * aritméticos
  + adição
  - subtração
  * multiplicação
  / divisão
  % módulo
  ** potência
 **/

const num1 = 10;
const num2 = 5;
console.log(num1 + num2); // 15

const num3 = 20;
const num4 = 4;
console.log(num3 - num4); // 16

const num5 = 6;
const num6 = 3;
console.log(num5 * num6); // 18

const num7 = 15;
const num8 = 5;
console.log(num7 / num8); // 3

const num9 = 10;
const num10 = 3;
console.log(num9 % num10); // 1

const num11 = 2;
const num12 = 3;
console.log(num11 ** num12); // 8


const nome = "Ba"
const numero = 0/0;
const nome1 = "a" 

console.log (nome + numero + nome1); // BaNa

/**
 ++ incremento
 -- decremento
 **/

 let contador = 0;
console.log(--contador); // -1
console.log(contador); // -1

const passo = 2;
let contador = 2;
contador *= passo;
console.log(contador); // 0
contador *= passo;
console.log(contador); // 4
contador *= passo;
console.log(contador); // 8
contador *= passo;
console.log(contador); // 16

// parseint coverte string em numero inteiro
// parsefloat leva em consideração números flutuantes tipo 3.14

//exemplo de parseint
const num1 = "10";
const num2 = "5";
console.log(parseInt(num1) + parseInt(num2)); // 15

// outro exemplo de parseint
// com number ele converte sendo inteiro ou não

const number65 = parseFloat("3.14");
const number66 = parseFloat("2.71");

const resultado = number65 + number66;
console.log(`A soma de ${number65} e ${number66} é igual a ${resultado}`); // A soma de 3.14 e 2.71 é igual a 5.85



const num70 = Number("42");
const num71 = Number("3.14");

const resultado = num70 ** num71;
console.log(`O resultado da potência de ${num70} por ${num71} é igual a ${resultado}`); // O resultado da potência de 42 por 3.14 é igual a 0.42