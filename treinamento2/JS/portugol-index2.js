// Cada atividade terá a mesma função para ativar dentro do HTML, visualize tirando o formato de comentário (/* */);

/*
function activateWorkspace(){
    //Desenvolver um algoritmo que efetue a soma de todos os números ímpares que são múltiplos de três, 
    //que se encontram no conjunto dos números de 1 até 500.

    var soma = 0;
    var i

    for(i = 1; i <= 500; i+=2){
        if(i % 2 != 0){
          soma+=i
        }
    };

    alert("A soma dos números ímpares de 1 até 500 é: "+ soma);
}
*/

/*
function activateWorkspace() {
    //Desenvolver um algoritmo que leia a altura de 15 pessoas. Este programa deverá calcular e mostrar:
    // a) A menor altura do grupo; 
    // b) A maior altura do grupo.

    var i
    var maiorAltura = 0;
    var menorAltura = 0;

    for (i = 0; i < 15; i++) {
        var altura = parseFloat(prompt("Digite a sua altura: "));

        if (i === 0) {
            maiorAltura = altura;
            menorAltura = altura;
        } else {
            if (altura > maiorAltura) {
                maiorAltura = altura;
            }
            if (altura < menorAltura) {
                menorAltura = altura;
            }
        }

    }

    alert("A maior altura do grupo é: " + maiorAltura + " e a menor altura é: " + menorAltura);
}
*/

/*
function activateWorkspace() {
    //Desenvolver um algoritmo que leia um número não determinado de valores.
    //Escreva a média aritmética dos valores lidos, a quantidade de valores positivos, a quantidade de valores negativos,
    // além do percentual de valores negativos e positivos.

    var numero = 0;
    var media = 0;
    var quantPos = 0;
    var quantNeg = 0;
    var quantidadeTotal = 0;
    var percentual_pos
    var percentual_neg
    var soma = 0;

    do {
        numero = parseFloat(prompt("Digite um número qualquer (digite 0 para encerrar o programa): "));

        quantidadeTotal++
        soma += numero

        if (numero > 0) {
            quantPos++
        }
        if (numero < 0) {
            quantNeg++
        }

        if (quantidadeTotal > 0) {
            media = soma / quantidadeTotal
            percentual_pos = (quantPos + 100) / quantidadeTotal
            percentual_neg = (quantNeg + 100) / quantidadeTotal
        }

    } while (numero != 0);

    alert("Foram inseridos: " + "\n" + quantPos + " Números Positivos. " + "\n" + quantNeg + " Números Negativos. " + "\n" + "A média aritmética dos números inseridos é: " + media + "\n" + "Com um percentual de números positivos: " + percentual_pos + " % e com números negativos: " + percentual_neg + " %.");
}
*/
/*
function activateWorkspace() {
    //Escrever um algoritmo que leia uma quantidade desconhecida de números e conte quantos deles estão nos seguintes intervalos: 
    // [0-25], 
    // [26-50], 
    // [51-75] e [76-100]. 
    // A entrada de dados deve terminar quando for lido um número negativo.

    var intervalo1 = 0;
    var intervalo2 = 0;
    var intervalo3 = 0;
    var intervalo4 = 0;
    var numero

    do {
        numero = parseInt(prompt("Digite um número entre 0 a 100: "));

        if (isNaN(numero) || numero > 100) {
            alert("Erro! Número fora do parâmetro ou não inserido");
            break;
        }

        if (numero >= 0 && numero <= 25) {
            intervalo1++
        } else if (numero >= 26 && numero <= 50) {
            intervalo2++
        } else if (numero >= 51 && numero <= 75) {
            intervalo3++
        } else if (numero >= 76 && numero <= 100) {
            intervalo4++
        }

    } while (numero >= 0);

    alert("Foram inseridos: " + "\n" + intervalo1 + " números no intervalo de 0 a 25; " + "\n" + intervalo2 + " números no intervalo de 26 a 50; " + "\n" + intervalo3 + " números no intervalo de 51 a 75; " + "\n" + intervalo4 + " números no intervalo de 76 a 100; ")
}*/
/*
function activateWorkspace() {
    //Faça um algoritmo estruturado que leia uma quantidade não determinada de números positivos. 
    //Calcule a quantidade de números pares e ímpares, a média de valores pares e a média geral dos números lidos. 
    // O número que encerrará a leitura será zero.

    var quantPar = 0;
    var quantImpar = 0;
    var quantidadeTotal = 0;
    var soma = 0;
    var somaPares = 0;
    var media = 0;
    var mediaPar = 0;
    var numeros

    do {
        numeros = parseInt(prompt("Digite um número qualquer (digite 0 para finalizar): "));

        quantidadeTotal++
        soma += numeros

        if (numeros % 2 == 0) {
            quantPar++
            somaPares += numeros
        } else {
            quantImpar++
        }

        if (quantidadeTotal > 0) {
            media = soma / quantidadeTotal
        }

        if (quantPar > 0) {
            mediaPar = somaPares / quantPar
        }

    } while (numeros !== 0)

    alert("A quantidade de números pares inseridos foram: " + quantPar + "\n" + "A quantidade de números ímpares inseridos foram: " + quantImpar + "\n" + "A média geral dos números: " + media + "\n" + "A média dos valores pares: " + mediaPar);

}
*/
/*
function activateWorkspace() {
    // Escrever um algoritmo que gera e escreve os números ímpares entre 100 e 200;

    var i

    for (i = 100; i < 200; i++) {
        if (i % 2 != 0) {
            document.write(i + "<br>")
        }
    }

}
*/

/*
function activateWorkspace(){
    // Escrever um algoritmo que leia um valor para uma variável N de 1 a 10
    // Calcule a tabuada de N. Mostre a tabuada na forma: 0 x N = 0, 1 x N = 1N, 2 x N = 2N, ...;

    var N = parseInt(prompt("Digite um número entre 1 a 10: "));
    var i
    var resultado

    if (N < 1 && N > 10){
        alert("Erro! Números fora do parâmetro");
    }

    for (i = 0; i <= 10; i++){
        resultado = N * i
        document.write(N + " x " + i + " = " + resultado + "<br>");
    }
}
*/

/*
function activateWorkspace() {
    // Escreva um algoritmo que leia um valor inicial A e uma razão R e imprima uma sequência em P.A. contendo 10 valores.

    var termo = 0
    var valorA = parseInt(prompt("Digite o valor incial da PA: "));
    var R = parseInt(prompt("Digite o valor da razão (R): "));
    var i

    for (i = 1; i <= 10; i++){
        termo = valorA + (i - 1) * R
        document.write(termo + "</br>");
    }
}
*/

/*
function activateWorkspace() {
    // Escreva um algoritmo que leia um valor inicial A e uma razão R e imprima uma sequência em P.G. contendo 10 valores.

    var termo = 0
    var valorA = parseInt(prompt("Digite o valor incial da PG: "));
    var Q = parseInt(prompt("Digite o valor da razão (Q): "));
    var i

    for (i = 1; i <= 10; i++) {
        termo = valorA * (Q ** (i - 1));
        document.write(termo + "</br>");
    }
}
*/
/*
function activateWorkspace() {
    //Escreva um algoritmo que leia um valor inicial A e imprima a sequência de valores do cálculo de A! e o seu resultado.

    var a = parseInt(prompt("Digite um número qualquer para fatorar: "));
    var i
    var fatorial = 1

    for (i = a; i > 0; i--) {
        fatorial = fatorial * i
    }

    document.write(a + "! = " + fatorial);

}
*/
