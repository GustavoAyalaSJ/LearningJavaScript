function lucroMercadoria() {
    let quantidade = parseInt(prompt("Digite a quantidade de mercadorias: "));
    let totalCompra = 0;
    let totalVenda = 0;
    let lucroTotal = 0;
    let lucroMenor10 = 0;
    let lucroEnt10e20 = 0;
    let lucroMaior20 = 0;

    for (let m = 1; m <= quantidade; m++) {
        let nomeMercadoria = prompt("Digite o nome da mercadoria: ");
        let precoCompra = parseFloat(prompt("Digite o preço de compra: "));
        let precoVenda = parseFloat(prompt("Digite o preço de venda: "));

        let lucroPercentual = ((precoVenda - precoCompra) / precoCompra) * 100;

        totalCompra += precoCompra;
        totalVenda += precoVenda;
        lucroTotal += (precoVenda - precoCompra);

        if (lucroPercentual < 10) {
            lucroMenor10++;
        } else if (lucroPercentual >= 10 && lucroPercentual <= 20) {
            lucroEnt10e20++;
        } else {
            lucroMaior20++;
        }
    }

    alert(
        "Quantidade de mercadorias com lucro menor que 10%: " + lucroMenor10 +
        "\nQuantidade de mercadorias com lucro entre 10% e 20%: " + lucroEnt10e20 +
        "\nQuantidade de mercadorias com lucro maior que 20%: " + lucroMaior20 +
        "\nValor total de Compra (R$): " + totalCompra.toFixed(2) +
        "\nValor total de Venda (R$): " + totalVenda.toFixed(2) +
        "\nLucro total (R$): " + lucroTotal.toFixed(2)
    );
}
