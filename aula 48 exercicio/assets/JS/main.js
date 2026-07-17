function verificarCarro(event){
    event.preventDefault();
    const carro = document.getElementById("carro").value.toLowerCase();
    const resultado = document.getElementById("resultado");

    switch(carro){
        case "fusca":
            resultado.innerHTML = "O fusca é um carro popular e econômico.";
            break;
        case "civic":
            resultado.innerHTML = "O Civic é um carro de médio porte, conhecido por seu conforto e desempenho.";
            break;
            case "corolla":
            resultado.innerHTML = "O Corolla é um carro confiável e eficiente, ideal para famílias.";
            break;
            case "mustang":
            resultado.innerHTML = "O Mustang é um carro esportivo icônico, conhecido por seu design e potência.";
            break;
            case "camaro":
            resultado.innerHTML = "O Camaro é um carro esportivo americano, famoso por seu desempenho e estilo agressivo.";
            break;
            case "tesla":
            resultado.innerHTML = "O Tesla é um carro elétrico inovador, conhecido por sua tecnologia avançada e sustentabilidade.";
            break;
            case "jeep":
            resultado.innerHTML = "O Jeep é um carro off-road robusto, ideal para aventuras e terrenos difíceis.";
            break;
            case "porsche":
            resultado.innerHTML = "O Porsche é um carro esportivo de luxo, conhecido por sua performance e design elegante.";
            break;
            case "lamborghini":
            resultado.innerHTML = "O Lamborghini é um carro esportivo de alto desempenho, famoso por seu design extravagante e velocidade impressionante.";
            break;
            case "palio":
            resultado.innerHTML = "O Palio é um carro compacto e acessível, popular em muitas regiões.";
            break;
            case "gol":
            resultado.innerHTML = "O Gol é um carro compacto e econômico, muito popular no Brasil.";
            break;
            case "uno":
            resultado.innerHTML = "O Uno é um carro compacto e versátil, conhecido por sua eficiência e praticidade.";
            break;
            case "hb20":
            resultado.innerHTML = "O HB20 é um carro compacto moderno, conhecido por seu design e tecnologia.";
            break;
            case "onix":
            resultado.innerHTML = "O Onix é um carro compacto popular, conhecido por sua economia e conforto.";
            break;
        default:
            resultado.innerHTML = "Modelo de carro não reconhecido.";
    }


}