// math arredondando para baixo

let num1 = 9.54578
let num2 = Math.floor(num1);
console.log(num2)

// math arredondando para cima

let num3 = 9.54578
let num4 = Math.ceil(num3)
console.log(num4)

//math round arredondando para o mais próximo

let num5 = 9.54578
let num6 = Math.round(num5)
console.log(num6)

//math max retorna o maior numero e o min retorna o menor numero
let num7 = 9
let num8 = 15
let num9 = 3
let num10 = Math.max(num7, num8, num9)
console.log(num10)

// math random retorna um numero aleatorio entre 0 e 1
const aleatorio = Math.round(Math.random() * (10 - 0) + 0)
console.log(aleatorio)
console.log(Math.PI)
console.log(Math.pow(2, 10))