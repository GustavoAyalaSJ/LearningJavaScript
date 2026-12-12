function mediaParesImpares(){

    let somaTotal = 0;
    let quantidadeTotal = 0;
    let quantidadePares = 0;
    let somaPares = 0;
    let quantidadeImpares = 0;
    let mediaPar = 0;
    let mediaGeral = 0;

    while(true){
        let numero = parseInt(prompt("Digite um número positivo qualquer: "));
        if (numero === 0){
            break;
        }

        somaTotal += numero
        quantidadeTotal++
        if(numero % 2 == 0){
            quantidadePares++
            somaPares += numero
        } else {
            quantidadeImpares++
        }

        if (quantidadeTotal > 0){
            mediaGeral = somaTotal / quantidadeTotal
        }
        if (quantidadePares > 0){
            mediaPar = somaPares / quantidadePares
        }
    }

    alert("\nResultado:\n"+
        "A média geral foi: "+ mediaGeral + "\n" +
        "Quantidade de números pares inseridos: "+ quantidadePares + "\n" +
        "A média de valores pares foram: "+ mediaPar + "\n" +
        "Quantidade de número ímpares inseridos: " + quantidadeImpares
    );
}