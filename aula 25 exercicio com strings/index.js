const nomeCompleto = prompt("Digite seu nome completo:");

document.body.innerHTML += `Seu nome é: ${nomeCompleto}.<br>`;
document.body.innerHTML += `Seu nome tem ${nomeCompleto.length} letras.<br>`;
document.body.innerHTML += `A segunda letra do seu nome é: ${nomeCompleto[1]}<br>`;
document.body.innerHTML += `Qual o primeiro índice da primeira letra "a"do seu nome? ${nomeCompleto.indexOf('a')}<br>`;
document.body.innerHTML += `Qual o último índice da última letra "a" do seu nome? ${nomeCompleto.lastIndexOf('a')}<br>`;
document.body.innerHTML += `As últimas 3 letras do seu nome são: ${nomeCompleto.slice(-3)}<br>`;
document.body.innerHTML += `As palavras do seu nome são: ${nomeCompleto.split(" ")}<br>`;
document.body.innerHTML += `Seu nome com letras maiúsculas: ${nomeCompleto.toUpperCase()}<br>`;
document.body.innerHTML += `Seu nome com letras minúsculas: ${nomeCompleto.toLowerCase()}<br>`;

