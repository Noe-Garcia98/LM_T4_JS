const nombre = prompt ("Introduce nombre");

if (nombre === null || nombre.trim() ==="") {
    console.log("No has introducido ningún valor");
} else {
    let num1 = prompt ("Introduce el primer número");
    let num2 = prompt ("Introduce el segundo número");

    if (num1 === null || num1.trim() === "" && num2 === null || num2.trim() === "") {

        console.log("No has introducido ningún valor o faltan valores.");

    } else {
        numero1 = Number(num1);
        numero2 = Number(num2);
        if (!Number.isFinite(numero1) && !Number.isFinite(numero1)) {

        console.log("Error. Los números no son válidos.")

        } else {
            let suma = numero1 + numero2;

            console.log(nombre + ", la suma es " + suma)

        }
    }

}
    

