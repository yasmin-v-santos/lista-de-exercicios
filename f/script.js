let a = prompt("Digite o valor de A:");
let b = prompt("Digite o valor de B:");

let reserva = a; 
a = b;
b = reserva;

alert("Valores trocados!\nA agora vale: " + a + "\nB agora vale: " + b);