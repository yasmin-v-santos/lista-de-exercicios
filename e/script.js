let valor = prompt("Digite o valor original da prestação:");
let taxa = prompt("Digite a taxa de juros (em %):");
let tempo = prompt("Digite o tempo de atraso (em meses/dias):");

valor = parseFloat(valor);
taxa = parseFloat(taxa);
tempo = parseFloat(tempo);

let prestacao = valor + (valor * (taxa / 100) * tempo);

alert("O valor da prestação em atraso é: R$ " + prestacao.toFixed(2));