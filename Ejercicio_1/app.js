console.log("Hola mundo");

  alert("¡Bienvenid@ a mi primera página web!");

  const precio=4.5;
  let cantidad=2;
  cantidad=cantidad+1;
  let pedidos=3

  const total= precio*cantidad;
  console.log("El total es: " + total);
console.log(typeof precio); // number

const colores = ["rojo", "verde", "azul"];
console.log(colores[0]);
console.log(colores.length);

const persona={
    nombre: "Noe",
    edad:28,
    ciudad: "Palma"
}
console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.ciudad);

const mensaje = `Hola ${persona.nombre}, tienes ${pedidos} pedidos pendientes.`;
console.log(mensaje);

const entrada= prompt("Introduce tu nombre");

if (entrada===null) {
    console.log("Has cancelado");
} else {
    console.log("Hola " + entrada.trim() + ", bienvenido@ a mi página");
}