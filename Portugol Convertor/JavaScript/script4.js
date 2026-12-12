function Entrevista() {
    let entrevistados = 2000;

    let totalH = parseInt(prompt("Digite o total de homens entrevistados: "));
    let totalM = parseInt(prompt("Digite o total de mulheres entrevistadas: "));

    totalH + totalM == entrevistados;

    if (totalH + totalM > entrevistados) {
        alert("Quantidade ultrapassada! Limite de até 2000.")
        return;
    }

    let homensS = parseInt(prompt("Digite quantos homens responderam SIM: "));
    let homensN = parseInt(prompt("Digite quantos homens responderam NÃO: "));

    let mulheresS = parseInt(prompt("Digite quantos mulheres responderam SIM: "));
    let mulheresN = parseInt(prompt("Digite quantos mulheres responderam NÃO: "));

    let pms = (mulheresS * 100) / totalM;
    let phn = (homensN * 100) / totalH;

    alert("\n Número de pessoas que responderam SIM: " + (homensS + mulheresS) +
        "\n Número de pessoas que responderam NÃO: " + (homensN + mulheresN) +
        "\n Porcentagem de mulheres que responderam SIM: " + pms + "%" +
        "\n Porcentagem de homens que responderam NÃO: " + phn + "%")
}