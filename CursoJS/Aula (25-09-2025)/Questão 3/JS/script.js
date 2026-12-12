function calcularSalario() {
    var horas = parseFloat(document.getElementById("horario").value);
    var valorHora = parseFloat(document.getElementById("valor").value);
    var salarioTotal;

    var horasNormais = Math.min(horas, 160);
    var horasExtras = Math.max(horas - 160, 0);

    salarioTotal = (horasNormais * valorHora) + (horasExtras * valorHora * 1.5);

    alert("O salário é R$ " + salarioTotal.toFixed(2));
}
