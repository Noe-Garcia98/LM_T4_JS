
function leerNumero(mensaje) {
  const texto = prompt(mensaje);
  if (texto === null || texto.trim() === "") {
    return null;
  }
  const numero = Number(texto);
  if (Number.isFinite(numero)) return numero;
  return null;
}

function calcular(a,b, operacion) {

  let total = 0;
  switch (operacion){
    case "+":
      total = a + b;
      return total;
      break;

    case "-":
      total = a - b;
      return total;
      break;
    
    case "*":
      total = a * b;
      return total;
      break;

    case "/":
      if (b === 0){
        return "División por 0 no válida";
      } else {
        total = a / b;
        return total;
        break;
      }
      default:
        return "La operación seleccionada no es válida.";
  } 
}
console.log("Resultado:");

const a = leerNumero("Pon un número");

const operacion = prompt("Elige operación");

const b = leerNumero("Pon otro número");

if (a === null || b === nul || operacion || null)

total = calcular(a,b,operacion);

console.log(total);




