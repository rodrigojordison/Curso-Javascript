const pessoa1 = {
  nome: "João",
  sobrenome: "Silva",
  idade: 30,
  cidade: "São Paulo",

  fala() {
    console.log(
      `Olá, meu nome é ${this.nome} ${this.sobrenome}, tenho ${this.idade} anos e moro em ${this.cidade}.`,
    );
  }, // ← vírgula aqui

  incrementarIdade() {
    // ← dentro do objeto
    this.idade++;
  }, // ← sem vírgula no último
}; // ← fecha o objeto aqui

pessoa1.fala();
pessoa1.incrementarIdade();

pessoa1.fala();
pessoa1.incrementarIdade();
pessoa1.fala();
pessoa1.incrementarIdade();
pessoa1.fala();
pessoa1.incrementarIdade();

// const pessoa2 = {
//     nome: 'Maria',
//     sobrenome: 'Oliveira',
//     idade: 55,
//     cidade: 'São Paulo'
// };

// console.log(pessoa1.nome);
// console.log(pessoa1.sobrenome);
// console.log(pessoa1.idade);
// console.log(pessoa1.cidade);

// function criarPessoa(nome, sobrenome, idade, cidade){
//     return{nome, sobrenome, idade, cidade};
// }
// const pessoa4 = criarPessoa('João', 'Silva', 30, 'São Paulo');
// const pessoa5 = criarPessoa('Maria', 'Oliveira', 55, 'São Paulo');
// console.log(pessoa4.nome, pessoa4.sobrenome, pessoa4.idade, pessoa4.cidade);
// console.log(pessoa5);
