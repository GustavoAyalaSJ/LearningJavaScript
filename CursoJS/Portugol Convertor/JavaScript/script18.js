function vetorOrdem() {
    let numero = [];

    for (let i = 0; i < 50; i++) {
        numero[i] = parseFloat(prompt("Digite o " + (i + 1) + "º número: "));
    }

    let codigo = parseInt(prompt(
        "Deseja:\n" +
        "0 - Finalizar algoritmo.\n" +
        "1 - Visualizar seu vetor.\n" +
        "2 - Visualizar seu vetor, só que inverso."
    ));

    if (codigo === 0) {
        alert("Programa finalizado!");
    } else if (codigo === 1) {
        let resultado = "";
        for (let i = 0; i < 50; i++) {
            resultado += numero[i] + " ";
        }
        alert("Vetor:\n" + resultado);
    } else if (codigo === 2) {
        let resultado = "";
        for (let i = 49; i >= 0; i--) {
            resultado += numero[i] + " ";
        }
        alert("Vetor inverso:\n" + resultado);
    }
}
