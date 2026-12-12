function ParesVetor() {
    let vetor = [];
    let numero = 2;

    for (let i = 0; i < 10; i++) {
        vetor[i] = numero;
        numero += 2;
    }

    let resultado = "";
    for (let i = 0; i < 10; i++) {
        resultado += vetor[i] + " ";
    }

    alert("Os números pares de 2 a 20 são:\n" + resultado);
}
