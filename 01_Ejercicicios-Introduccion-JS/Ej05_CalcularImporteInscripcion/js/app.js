function importeTotal(precio, cantidad) {
  
  if (cantidad >= 4){
    let descuento= precio*cantidad*0.10;
    let precioTotal= precio*cantidad;
    return precioTotal - descuento;
  } else {
    return precio*cantidad;
  }
}

const total = importeTotal(12,3);

console.log("Importe de la inscripción: " + total);


    
