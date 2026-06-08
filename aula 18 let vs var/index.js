var nome = "João";
var nome = "Maria";
console.log(nome); // Erro: Identifier 'nome' has already been declared

// utilizando duas variaveis declarando com var a primeira variavel é alterada para a segunda
// mas alterando com let eu não posso, pois a variavel já foi declarada,
// e o let tem um escopo de bloco, ou seja, ele só é acessível dentro do bloco onde foi declarado.
// Já o var tem um escopo de função, ou seja, ele é acessível em todo o corpo da função onde foi
//  declarado.

// Nesse exemplo vai dar erro, pois a idade ja foi declarada com var,
// e o let não pode ser redeclarado, pois ele tem um escopo de bloco, ou seja, ele
// só é acessível dentro do bloco onde foi declarado.
var idade = 30;
let idade = 25; // Erro: Identifier 'idade' has already been declared
console.log(idade); // Erro: Identifier 'idade' has already been declared
