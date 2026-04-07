let pi = 3.14159;
let raio = prompt("Digite o raio da lata:");
let altura = prompt("Digite a altura da lata:");

raio = parseFloat(raio);
altura = parseFloat(altura);

let volume = pi * (raio * raio) * altura;

alert("O volume da lata é: " + volume.toFixed(2));