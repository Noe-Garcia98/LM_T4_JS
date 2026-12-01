let secreto = 6;
const salir = false;
alert("Adivina el número");

do {
  const numero = prompt("Pon un número");

  if (numero === null || numero.trim() === "") {
    alert("Has cancelado");
    break;
  } 

  let num = Number(numero);

  if (!Number.isFinite(num)) {
    alert("Número no válido");

  } else if (num > secreto) {
    alert("Demasiado alto");
  
  } else if (num < secreto) {
    alert("Demasaido bajo");

  } else if (num === secreto) {
    alert("¡Has acertado!");
    salir = true;

  }

} while (salir === false);





