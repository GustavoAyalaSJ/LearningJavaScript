function extenso(n) {
    if (n < 10) {
        return unidade(n)
    } else if (n >= 10 && n < 100) {
        return dezena(n)
    } else if (n < 1000){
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
    let dezenas = ["dez", "onze", "doze", "treze", "quartorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove"]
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


