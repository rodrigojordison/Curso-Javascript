//saber o ano de nascimento
const num1 = Number(prompt("Digite o ano atual:"));
const num2 = Number(prompt("Digite sua idade:"));

const resultado = num1 - num2;


alert(`Você nasceu em: ${resultado}`);

//par ou impar

const num3 = Number(prompt("Digite um número:"));

if (num3 % 2 === 0) {
    alert("O número é par.");
} else {
    alert("O número é ímpar.");
}