const form = document.querySelector('form');
const pesoInput = document.getElementById('peso');
const alturaInput = document.getElementById('altura');
const resultadoOutput = document.getElementById('resultado');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    calcularIMC();
});

function calcularIMC() {
    const peso = parseFloat(pesoInput.value);
    const altura = parseFloat(alturaInput.value);
    const imc = peso / (altura * altura);

    if (imc < 18.5) {
        resultadoOutput.textContent = `Seu IMC é: ${imc.toFixed(2)} - Abaixo do peso`;
    } else if (imc <= 24.9) {
        resultadoOutput.textContent = `Seu IMC é: ${imc.toFixed(2)} - Peso normal`;
    } else if (imc <= 29.9) {
        resultadoOutput.textContent = `Seu IMC é: ${imc.toFixed(2)} - Sobrepeso`;
    } else if (imc <= 34.9) {
        resultadoOutput.textContent = `Seu IMC é: ${imc.toFixed(2)} - Obesidade grau 1`;
    } else if (imc <= 39.9) {
        resultadoOutput.textContent = `Seu IMC é: ${imc.toFixed(2)} - Obesidade grau 2`;
    } else {
        resultadoOutput.textContent = `Seu IMC é: ${imc.toFixed(2)} - Obesidade grau 3`;
    }
}