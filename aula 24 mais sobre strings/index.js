// Para usar aspas nas strings dentro de outra aspas, podemos usar a barra invertida \ para escapar
//  as aspas internas. Por exemplo:
const frase = "Ele disse: \"Olá, mundo!\"";
console.log(frase); // Output: Ele disse: "Olá, mundo!"

//[podemos também mandar apenas imprimir qualquer letra que esteja na frase usando
//o colchete [] e o índice da letra que queremos imprimir. Por exemplo:
const frase2 = "JavaScript é incrível!";
console.log(frase2[0]); // Output: J
console.log(frase2[11]); // Output: é

//charat() é um método que retorna o caractere em uma posição específica em uma string. Por exemplo:
const frase3 = "Aprender JavaScript é divertido!";
console.log(frase3.charAt(0)); // Output: A
console.log(frase3.charAt(10)); // Output: J

//podemos concatenar com o concat
const parte1 = "Olá, ";
const parte2 = "mundo!";
const fraseCompleta = parte1.concat(parte2);
console.log(fraseCompleta); // Output: Olá, mundo!

let nome = "Maria";
console.log(nome.concat(' é ', ' uma ', ' programadora ')); // Output: Maria é uma programadora 


//Essa forma é a que mais gosto de utilizar, pois é mais simples e legível. 
// Podemos usar a crase ` para criar uma string e inserir variáveis ou expressões dentro dela usando
//  ${}. Por exemplo:
let carro = "Fusca";
console.log(`O meu ${carro} é azul!`); // Output: O meu Fusca é azul!

// O indexof() é um método que retorna o índice da primeira ocorrência de um caractere ou substring
//  em uma string. Por exemplo:
const frase4 = "O JavaScript é uma linguagem de programação.";
console.log(frase4.indexOf("o", 5)); // Output: 2
console.log(frase4.indexOf("programação")); // Output: 31

//para saber a quantidade de caracteres de uma string, podemos usar a propriedade length. Por exemplo:
const frase5 = "Contando os caracteres!";
console.log(frase5.length); // Output: 23

// O slice() é um método que extrai uma parte de uma string e retorna uma nova string. 
// Ele recebe dois parâmetros: o índice inicial e o índice final (opcional). Por exemplo:
const frase6 = "Extraindo uma parte da string.";
console.log(frase6.slice(0, 10)); // Output: Extraindo
console.log(frase6.slice(11)); // Output: uma parte da string.

//transformar para maiúsculos
