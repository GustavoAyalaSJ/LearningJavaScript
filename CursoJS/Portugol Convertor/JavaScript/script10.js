function invertaloNumeros() {

    let intervalo1 = 0;
    let intervalo2 = 0;
    let intervalo3 = 0;
    let intervalo4 = 0;

    while (true) {
        let numero = parseInt(prompt("Digite um número qualquer:"));
        if (numero < 0) {
            break;
        }
        if (numero >= 0 && numero <= 25) {
            intervalo1++;
        } else if (numero >= 26 && numero <= 50) {
            intervalo2++;
        } else if (numero >= 51 && numero <= 75) {
            intervalo3++;
        } else if (numero >= 76 && numero <= 100) {
            intervalo4++;
        }
    }

    alert("Foram impressos: " + intervalo1 + "números entre 0 e 25" + "\n" +
        "Foram impressos: " + intervalo2 + "números entre 26 e 50" + "\n" +
        "Foram impressos: " + intervalo3 + "números entre 51 e 75" + "\n" +
        "Foram impressos: " + intervalo4 + "números entre 76 e 100" + "\n")
}