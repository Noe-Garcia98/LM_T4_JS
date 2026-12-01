const texto = prompt("Introduce numero entero");

if (texto === null || texto.trim() === "") {
console.log("No has introducido ningún valor.");
} else {
    numero = Number(texto);
    if (!Number.isInteger(numero)){
        console.log("No es un numero entero");
    } else if (numero % 2 === 0){
        console.log("El número es par");
    } else {
        console.log("El numero es impar");
    }
}