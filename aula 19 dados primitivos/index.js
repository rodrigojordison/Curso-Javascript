// string, number, undefined, null, boolean, symbol

//string
const nome = 'João';
const nome1 = "Maria";
const nome2 = `José`;

//number
const num = 10;
const num2 = 3.14;

//undefined
let nomeAluno;

//null
const sobrenomeAluno = null;

//boolean
const isAluno = true;
const isProfessor = false;

console.log(typeof nome); // string
console.log(typeof num); // number
console.log(typeof nomeAluno); // undefined
console.log(typeof sobrenomeAluno); // object
console.log(typeof isAluno); // boolean
console.log(typeof isProfessor); // boolean

const a = [1,2];
const b = a;
console.log(a,b)

b.push(3);
console.log(a,b)
