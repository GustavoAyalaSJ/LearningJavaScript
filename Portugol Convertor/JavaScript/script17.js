function IdadeVetor2() {
    let nome = [];
    let idade = [];
    let idadeJovem = 0;
    let idadeIdosa = 0;

    for (let i = 0; i < 20; i++) {
        nome[i] = prompt("Digite o nome da " + (i + 1) + "ª pessoa: ");
        idade[i] = parseInt(prompt("Digite a idade da " + (i + 1) + "ª pessoa: "));

        if (idade[i] < idade[idadeJovem]) {
            idadeJovem = i;
        }
        if (idade[i] > idade[idadeIdosa]) {
            idadeIdosa = i;
        }
    }

    alert("A pessoa mais velha é: " + nome[idadeIdosa] + " com " + idade[idadeIdosa] + " anos." + "\n" +
        "A pessoa mais nova é " + nome[idadeJovem] + " com " + idade[idadeJovem] + " anos."
    )
}