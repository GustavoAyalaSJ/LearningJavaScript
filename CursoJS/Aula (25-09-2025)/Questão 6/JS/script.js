function calcular(){
    var quantidade = parseFloat(document.getElementById('quantidade').value);
    var preco = parseFloat(document.getElementById('preço1').value);
    var total = quantidade * preco;
    var desconto;

    if (quantidade <= 5){
        desconto = 0.02;
    } else if (quantidade > 5 && quantidade <= 10){
        desconto = 0.03;
    }   else {
        desconto = 0.05;
    }
    var valorDesconto = total * desconto;
    var precoFinal = total - valorDesconto;

    document.getElementById('total').value = total.toFixed(2);
    document.getElementById('desconto').value = valorDesconto.toFixed(2);
    document.getElementById('preço2').value = precoFinal.toFixed(2);
}

document.querySelector('form').addEventListener('submit', function (event) {
    event.preventDefault();
});