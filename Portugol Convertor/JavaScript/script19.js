function OperadoresMatemáticosemVetores() {
    let vetor = []
    let operadores = []

    for (let i = 0; i < 15; i++) {
        vetor[i] = parseFloat(prompt("Digite o " + (i + 1) + "º número: "));
    }

    let x = parseFloat(prompt("Digite a posição X (entre 1 e 15): "));
    let y = parseFloat(prompt("Agora, digite a posição Y (entre 1 e 15): "));

    x -= 1;
    y -= 1;

    operadores[0] = vetor[x] + vetor[y];
    operadores[1] = vetor[x] - vetor[y];
    operadores[2] = vetor[x] * vetor[y];
    operadores[3] = (vetor[y] !== 0) ? (vetor[x] / vetor[y]) :

        alert("\nResultados dos operadores: " + "\n" +
            "Soma: " + operadores[0] + "\n" +
            "Subtração: " + operadores[1] + "\n" +
            "Multiplicação: " + operadores[2] + "\n" +
            "Divisão: " + operadores[3] + "\n"
        );
}