const animales = [
  { nombre: "Luna", disponible: true },
  { nombre: "Toby", disponible: false },
  { nombre: "Nala", disponible: true }
];

let cantDisponibles = 0;

for (let animal of animales) {

  if (animal.disponible === true) {

  console.log(animal.nombre);
  cantDisponibles++;
  }
}
console.log("disponibles para adopción: " + cantDisponibles);


    
