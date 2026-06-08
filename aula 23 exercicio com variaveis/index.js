let varA = 'A' //B
let varB = 'B' //C
let varC = 'C' //A

console.log(varA, varB, varC)

// Jeito 1
// let varAux = varA
// varA = varB
// varB = varC
// varC = varAux

// Jeito 2
const novo = [varA, varB, varC] = [varB, varC, varA]

console.log(novo)
