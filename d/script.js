let tempo = prompt("Digite o tempo gasto na viagem (em horas):");
let velocidade = prompt("Digite a velocidade média (em Km/h):");

tempo = parseFloat(tempo);
velocidade = parseFloat(velocidade);

let distancia = tempo * velocidade;
let litros_usados = distancia / 12;

alert("Velocidade média: " + velocidade + " Km/h");
alert("Tempo gasto: " + tempo + " horas");
alert("Distância percorrida: " + distancia + " Km");
alert("Litros utilizados: " + litros_usados.toFixed(2) + " L");