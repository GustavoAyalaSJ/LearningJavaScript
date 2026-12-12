function vendas() {
    var salarioFixo = parseFloat(document.getElementById("salario").value);
    var vendaPorMes = parseFloat(document.getElementById("valor").value);
    var comissao;

    if (vendaPorMes <= 1500) {
        comissao = vendaPorMes * 0.03;
    } else {
        comissao = (1500 * 0.03) + ((vendaPorMes - 1500) * 0.05);
    }

    var salarioTotal = salarioFixo + comissao;

    alert("O salário total bateu: R$ " + salarioTotal.toFixed(2));
}
