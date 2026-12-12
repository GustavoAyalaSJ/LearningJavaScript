function mediaAritméticaN() {
    let quantidadeP = 0;
    let quantidadeT = 0;
    let quantidadeN = 0;
    let soma = 0;

    let numero = parseInt(prompt("Digite um número: "));

    while (numero != 0) {
        quantidadeT++;
        soma += numero;

        if (numero > 0) {
            quantidadeP++;
        } else {
            quantidadeN++;
        }

        numero = parseInt(prompt("Digite outro número (0 para sair): "));
    }

    if (quantidadeT > 0) {
        let media = soma / quantidadeT;
        let percentual_positivos = (quantidadeP * 100.0) / quantidadeT;
        let percentual_negativos = (quantidadeN * 100.0) / quantidadeT;

        alert("Resultado: \n" +
            "A média aritmética foi: " + media.toFixed(2) + "\n" +
            "A quantidade de números positivos é: " + quantidadeP + "\n" +
            "A quantidade de números negativos é: " + quantidadeN + "\n" +
            "O percentual positivo foi: " + percentual_positivos.toFixed(2) + "%\n" +
            "O percentual negativo foi: " + percentual_negativos.toFixed(2) + "%");
    }
}
