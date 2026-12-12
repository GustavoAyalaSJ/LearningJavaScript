function fatorial() {
    let a = parseInt(prompt("Digite o valor de A: "));
    let fatorial = 1;
    let expressao = a + "! = ";

    for (let i = a; i > 0; i--) {
        fatorial *= i;
        expressao += i;
        if (i > 1) {
            expressao += " * ";
        }
    }

    expressao += " = " + fatorial;
    alert(expressao);
}
