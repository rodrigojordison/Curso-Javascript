const hora = 10;

if (hora < 12) {
    console.log("Bom dia!");
}

if (hora >= 12 && hora < 18) {
    console.log("Boa tarde!");
} else {
    console.log("Boa noite!");
}



const numero = prompt("Digite um número: ");

if (numero > 0) {
    console.log("O número é positivo.");
} else if (numero < 0) {
    console.log("O número é negativo.");
} else {
    console.log("O número é zero.");
}

const usuario = prompt("Digite seu nome: ");
const senha = prompt("Digite sua senha: ");

if (usuario === "admin" && senha === "1234") {
    console.log("Acesso concedido.");
} else {
    console.log("Acesso negado.");
} 