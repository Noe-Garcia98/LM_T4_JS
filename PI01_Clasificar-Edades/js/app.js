function leerNumero(mensaje) {
  const texto = prompt(mensaje);
  if (texto === null || texto.trim() === "") {
    return null;
  }

  const numero = Number(texto);
  if (Number.isFinite(numero)) return numero;
  return null;
}

const edad = leerNumero("Introduce edad");


    

