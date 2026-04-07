let cotacao = parseFloat(prompt("Cotação do Dólar:"));
let dolares = parseFloat(prompt("Quantidade de Dólares:"));

let reais = dolares * cotacao;
alert("Valor em Reais: R$ " + reais.toFixed(2));