// //to string serve para converter algo em texto

// let num1 = 1;
// let num2 = 2.5;

// //para deixar a vaiavel para string
// num1 = num1.toString();

// console.log(num1.toString() + num2);
// console.log(typeof num1) 

// //tofixed serve para limitar o numero de casas decimais

// let num3 = 1.23456789;
// console.log(num3.toFixed(2)); // 1.23

// //isinterger serve para verificar se o numero é inteiro ou não
// let num4 = 10;
// let num5 = 10.5;
// console.log(Number.isInteger(num4)); // true
// console.log(Number.isInteger(num5)); // false

// //isnan serve para verificar se o valor é um numero ou não
// let temp = num1 * 'olá'
// console.log(Number.isNaN(temp)); // true


let num1 = 10;
let num2 = 0.4;

num1 += num2;
num1 += num2;
num1 += num2;
num1 += num2;
num1 += num2;
console.log(num1); // 10.4
console.log(num1.toFixed(2)); // 10.40
console.log(Number.isNaN(num1)); // false
console.log(Number.isInteger(num2)); // false
console.log(Number.isInteger(num1)); // false

let num3 = Number(20);

console.log(Number.isInteger(num3)); // true