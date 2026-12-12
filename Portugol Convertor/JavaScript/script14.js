function ProgressaoAritmetica() {
    let a = parseInt(prompt("Digite o valor de A (primeiro termo): "));
    let r = parseInt(prompt("Digite o valor da razão: "));
    let resultado = "";

    for (let i = 0; i < 10; i++) {
        let termo = a + i * r;
        resultado += termo + "\n";
    }

    alert("Progressão Aritmética:\n" + resultado);
}

function ProgressaoGeometrica() {
    let a = parseInt(prompt("Digite o valor de A (primeiro termo): "));
    let r = parseInt(prompt("Digite o valor da razão: "));
    let resultado = "";

    for (let i = 0; i < 10; i++) {
        let termo = a * Math.pow(r, i);
        resultado += termo + "\n";
    }

    alert("Progressão Geométrica:\n" + resultado);
}
