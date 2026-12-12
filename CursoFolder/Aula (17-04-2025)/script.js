/*1. Soma por posição
function startActivity() {
    let numero = [];
    let posicao;
    let x, y

    for (let i = 0; i < 8; i++) {
        valores = parseInt(prompt("Digite um valor para " + (i + 1)))
        numero.push(valores);
    }

    x = parseInt(prompt("Digite um número para posição X (entre 1 e 8) "));
    y = parseInt(prompt("Digite um número para posição Y (entre 1 e 8) "));
    if (isNaN(x) || isNaN(y) || x < 1 || x > 8 || y < 1 || y > 8) {
        alert("Erro. Algarismo inválido para operação.");
        return;
    }

    x -= 1
    y -= 1

    posicao = numero[x] + numero[y]
    alert("O resultado da soma é " + posicao + "\n")
}
*/

/*2. Escrita de números por extenso
function startActivity() {
    function extenso(n) {
        if (n < 10) {
            return unidade(n)
        } else if (n >= 10 && n < 100) {
            return dezena(n)
        } else if (n < 1000) {
            return centena(n)
        }
    }

    function unidade(n) {
        let unidades = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove"]
        return unidades[n]
    }

    function dezena(n) {
        let d = parseInt(n / 10)
        let u = n % 10;
        let dezenas = ["dez", "onze", "doze", "treze", "quatorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove"]
        let dezenas2 = ["vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"]
        if (d === 1) {
            return dezenas[u]
        } else {
            return dezenas2[d - 2] + (u !== 0 ? " e " + unidade(u) : "")
        }
    }

    function centena(n) {
        let c = parseInt(n / 100)
        let d = n % 100
        let centenas = ["cem", "duzentos", "trezentos", "quatrocentos", "quinhentos", "seiscentos", "setecentos", "oitocentos", "novecentos"]

        if (n === 100) {
            return centenas[0]
        } else if (c === 1) {
            return "cento" + (d !== 0 ? " e " + extenso(d) : "")
        } else {
            return centenas[c - 1] + (d !== 0 ? " e " + extenso(d) : "")
        }
    }

    let numero = parseInt(prompt("Digite um número qualquer: "))
    alert(extenso(numero))
}
*/

/*3. Soma básica
function startActivity() {

    let n1 = parseInt(prompt("Digite o primeiro número: "));
    let n2 = parseInt(prompt("Digite o segundo número: "));
    let soma = 0;

    soma = n1 + n2

    alert(soma);
}
*/
