let numTab = prompt ("Introduce un número para hacer su tabla de multiplicar");


if (numTab === null || numTab.trim() === "" ) {

    console.log ("No has introducido ningun número");
    
} else {
    
    let numero = Number(numTab);

    if (Number.isFinite(numero) && Number.isInteger(numero)) {

        console.log("La tabla del " + numero);

        for (let i = 0; i <= 10; i++) {
            let resultado = numero * i;
            console.log(numero + " x " + i + " = " + resultado);
        }
    } else {
        console.log("El valor introducido no es válido.")
    }
}

    

