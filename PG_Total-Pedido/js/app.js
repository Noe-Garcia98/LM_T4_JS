function calcularTotal(precio, uds) {
  return precio * uds;
}

const total = calcularTotal(4.5, 3);
const salida = document.getElementById("resultado");
salida.textContent = "Total: " + total.toFixed(2) + " €";
