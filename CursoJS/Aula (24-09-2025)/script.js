document.querySelector(".form1").addEventListener("submit", function(event) {
    event.preventDefault();

    const numero = document.getElementById("valor").value.trim();
    const extenso = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove"];

    document.getElementById("numeroExtenso").value = extenso[parseInt(numero)];
});
