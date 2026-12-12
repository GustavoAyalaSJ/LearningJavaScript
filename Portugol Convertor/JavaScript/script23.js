function somaElementosMatriz() {
    let matriz = [];
    let soma = 0;

    for (let i = 0; i < 3; i++) {
        matriz[i] = [];
        for (let j = 0; j < 3; j++) {
            matriz[i][j] = parseInt(prompt("Digite o valor da linha " + i + "da coluna " + j + ": "))
            soma += matriz[i][j]
        }
    }

    let resultado = "Matriz 3x3: \n"

    for (let i = 0; i < 3; i++) {
        matriz[i] = " ";
        for (let j = 0; j < 3; j++) {
            resultado += matriz[i][j] + " ";
        }
        resultado += "\n";
    }
    resultado += "\nA soma de todos os elementos da matriz é: " + soma;

    alert(resultado);
}