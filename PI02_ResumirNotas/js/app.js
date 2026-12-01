/* resumir notas*/

const notas = [4, 7, 5, 9, 3];
let suma = 0;
let aprobados = 0;

for (let i = 0; i < notas.length; i++){
  suma += notas[i];
  if (notas[i] >= 5) aprobados++;
}
if (notas.length === 0) {
  console.log("Sin notas");
} else {
  console.log("Media: " + (suma/notas.length));
  console.log("Apobadas: " + aprobados);
}


    

