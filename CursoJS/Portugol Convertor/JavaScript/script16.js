function MediaIdadeVetor() {
    let idade = [];
    let maiorIdade = 0;
    let menorIdade = Infinity;
    let soma = 0;

    for (let i = 0; i < 15; i++) {
        idade[i] = parseInt(prompt("Digite a idade da " + (i + 1) + "ª pessoa: "));
        soma += idade[i];

        if (idade[i] > maiorIdade) {
            maiorIdade = idade[i];
        }
        if (idade[i] < menorIdade) {
            menorIdade = idade[i];
        }
    }

    let media = soma / 15;

    alert(
        "A maior idade do grupo é: " + maiorIdade + "\n" +
        "A menor idade do grupo é: " + menorIdade + "\n" +
        "A média das idades é: " + media.toFixed(2)
    );
}
