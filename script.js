function calcularIMC() {

    // Captura os valores 
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

// Converte os valores para número decimal
peso = parseFloat(peso);
altura = parseFloat(altura);

// Calcula o IMC
let imc = peso / (altura * altura);

// Variável para armazenar a classificação
let classificacao = "";

// Classifica o IMC
if (imc < 18.5) {
    classificacao = "Abaixo do peso";
} else if (imc < 24.9) {
    classificacao = "Peso normal";
} else if (imc < 29.9) {
    classificacao = "Sobrepeso";
} else {
    classificacao = "Obesidade";
}

// Exibe o resultado formatado com 2 casas decimais
document.getElementById("resultado").innerHTML =
    `Seu IMC é ${imc.toFixed(2)} - ${classificacao}`;}
