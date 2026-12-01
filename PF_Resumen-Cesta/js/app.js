
/*
function calcularTotal(precio, uds) {
  return precio * uds;
}

const total = calcularTotal(4.5, 3);
const salida = document.getElementById("resultado");
salida.textContent = "Total: " + total.toFixed(2) + " €";

*/

const cesta = [
  { producto: "Cuaderno", precio: 4.50, cantidad: 4},              
  { producto: "Bolígrafo", precio: 1.25, cantidad: 2}
];

if (cesta.precio === 0 || cesta.cantidad === 0) {
  console.log("Cesta vacia");

} else {

  let total = 0;
  let subtotal = 0;

  for(let i = 0; i < cesta.length; i++) {
    subtotal = cesta[i].precio * cesta[i].cantidad;
    total = total + subtotal;
  }
  
}

const salida = document.getElementById("resultado");
salida.textContent = "Total: " + total.toFixed(2) + " €";



    
/*
const pedido = {
  producto: "Cuaderno",
  precio: 4.50,
  cantidad: 3
};

const total = pedido.precio * pedido.cantidad;
console.log(total); // 13.5 
// */

    

