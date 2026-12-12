function calcularDesconto() {
    const litros = parseFloat(document.getElementById('litros').value);
    const tipo = document.querySelector('select').value;
    let precoPorLitro, desconto;

    if (tipo === 'alcool') {
        precoPorLitro = 2.90;
        if (litros <= 20) {
            desconto = 0.03;
        } else {
            desconto = 0.05;
        }
    } else if (tipo === 'gasolina') {
        precoPorLitro = 3.30;
        if (litros <= 20) {
            desconto = 0.04;
        } else {
            desconto = 0.06;
        }
    }

    const valorTotal = litros * precoPorLitro;
    const valorComDesconto = valorTotal - (valorTotal * desconto);
    document.getElementById('valor').value = valorComDesconto.toFixed(2);
}

document.querySelector('form').addEventListener('submit', function (event) {
    event.preventDefault();
});