function identifyMaior() {

    valor1 = parseFloat(document.getElementById("valor1").value)
    valor2 = parseFloat(document.getElementById("valor2").value)

    if (valor1 > valor2) {
        alert("O número " + valor1 + " é maior que o número " + valor2)
    }
    else if (valor2 > valor1) {
        alert("O número " + valor2 + " é maior que o número " + valor1)
    }
    else {
       alert ("Os valores são iguais");
    }
}
//Número ("valor") maior que;
//Número ("valor") maior que;
//Número ("valor");