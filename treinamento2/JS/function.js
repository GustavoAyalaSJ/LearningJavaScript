function calculadoraFunction() {
    const n1 = parseFloat(document.getElementById("n1").value);
    const n2 = parseFloat(document.getElementById("n2").value);
    const opcao = document.getElementById("options-select").value;
    const resultado = document.getElementById("result");
    const campoN2 = document.getElementById("n2");

    campoN2.disabled = false;

    if (n1 == NaN && n2 == NaN) {
        alert("Finalizando operação (ERRO)!");
        return;
    }

    let total = 0

    switch (opcao) {
        case "1":
            total = n1 + n2;
            break;
        case "2":
            total = n1 - n2;
            break;
        case "3":
            total = n1 * n2;
            break;
        case "4":
            if (n1 == 0 || n2 == 0) {
                alert("Erro! Algarismo inválido.");
            } else {
                total = n1 / n2;
                break;
            }
        case "5":
            total = n1 ** n2
            break;
        case "6":
            campoN2.disabled = true;
            total = 1;
            for (let i = 2; i <= n1; i++) {
                total *= i;
            }
            break;
        default:
            alert("Finalizando operação (ERRO)!");
            return;
    }

    resultado.innerHTML = total;
}