let kilos = prompt ("Introduce el peso (kg) del paquete");

if (kilos === null ) {
console.log("Registro cancelado");

} else if (kilos.trim() === "") {
  console.log("Campo vacío. Introduce un peso.");

} else {
  kilos = Number(kilos);

  if (Number.isFinite(kilos) && kilos > 0) {
    
    console.log("Peso registrado: " + kilos + " kg.")

  } else {
    console.log("Introduce un peso válido mayor que cero.")
  }
}

    
