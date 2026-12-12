function calcularTempo() {
    var inicio = parseInt(document.getElementById("horario1").value);
    var fim = parseInt(document.getElementById("horario2").value);
    var periodo;

    if (inicio === fim) {
        alert("O tempo de duração do jogo é: 24 horas");
    } else if (inicio > fim) {
        periodo = (24 - inicio) + fim;
        alert("O tempo de duração do jogo é " + periodo + " horas — estendendo para o dia seguinte.");
    } else {
        periodo = fim - inicio;
        alert("O tempo de duração do jogo é: " + periodo + " horas.");
    }
}