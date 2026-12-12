function calculo() {
    let Valor1 = parseFloat(document.form1.Valor1.value)
    let Valor2 = parseFloat(document.form1.Valor2 ? document.form1.Valor2.value : 0)
    let operacao = document.form1.operacao.value
    let Resultado

    if (operacao === "Adição") {
        Resultado = Valor1 + Valor2
    } else if (operacao === "Subtração") {
        Resultado = Valor1 - Valor2
    } else if (operacao === "Multiplicação") {
        Resultado = Valor1 * Valor2
    } else if (operacao === "Divisão") {
        if (Valor2 !== 0) {
            Resultado = Valor1 / Valor2
        } else {
            alert("Erro.")
            return
        }
    } else if (operacao === "Potência") {
        Resultado = Valor1 ** Valor2
    } else if (operacao === "Fatorial") {
        Resultado = 1
        for (let i = 2; i <= Valor1; i++) {
            Resultado *= i
        }

    }

    alert(Resultado)
}
