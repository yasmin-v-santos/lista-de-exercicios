let fahrenheit = prompt("Digite a temperatura em graus Fahrenheit:");
fahrenheit = parseFloat(fahrenheit);

let celsius = (fahrenheit - 32) * (5 / 9);

alert(fahrenheit + "°F convertido é: " + celsius + "°C");