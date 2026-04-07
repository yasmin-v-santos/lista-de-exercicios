let cotacao = parseFloat(prompt("Cotação do Dólar:"));
let reais = parseFloat(prompt("Quantidade de Reais:"));

let dolares = reais / cotacao;
alert("Valor em Dólares: US$ " + dolares.toFixed(2));