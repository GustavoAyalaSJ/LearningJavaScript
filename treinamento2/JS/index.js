// document.getElementById("texto").innerHTML="Meu primeiro texto<b> JS</b> !";

/*let a = 5
let b = 6
let c = 7*/

console.log(5 + 5); // 10;
console.log("5 + 5"); // 5 + 5 (tipo String);
console.log("5" + 1); //5 é definido como string e unifica com 1, formando 51;

/*var a = 1;
var b = 5;
var c = a + b;

console.log(c);*/

//Case Sensitive: Java Script não aceita variáveis com nomes diferentes ou sintaxe incorreta.

//var = Utilizada para armazenar informações dentro de uma linha;
/*var pote = "Bombom";
alert(pote);*/

//Formas de declaração de variável:
/*var a,b,c;

-- > Atribuição de Variável:
a = 2;
b = 3;
c = a + b;
alert(c);*/

//Concatenação de Palavras
/*
var nome, sobrenome, nomeCompleto, idade;

nome="Gustavo";
sobrenome = "Ayala";
idade = 21;
nomeCompleto = nome + " " + sobrenome;

pessoa = nomeCompleto + " " + "tem" + " " + idade + " " + "anos.";

document.getElementById("texto").innerHTML = pessoa;*/

//let e const = let não pode ser redeclarada, no caso de const, ela não pode ser reatribuida ou redeclarada.
/*
let pessoa = "Santos";
let pessoa = "Bruna";
*/

/*
const x = 10; -- > Sempre será 10;
{
    const x = 4; -- > Sintaxe ignorada;
}

document.getElementById("texto").innerHTML = x;*/

/*var valor1, total;
valor1 = 5;

total = ++valor1; // ou --valor1 para decrementar;
alert("O valor incrementado foi: "+ valor1);*/

/*var valor1, valor2
valor1 = 5;
valor2 = 2;

valor1 += valor2;*/ // valor1 = valor1 + valor2;

/*var valor1, valor2, comparar
valor1 = 5;
valor2 = 5;

comparar = (valor1 == valor2);
// != --> false (os valores são iguais);
// === --> true (mesmo valores e tipos);
// !== --> false;
alert(comparar);*/

/*function soma (valor1, valor2){
    return valor1+valor2;
}

var total = soma(1, 1);
alert(total);*/
/*
function paraCelsius(valorFahrenheit){
    return (5 / 9) * (valorFahrenheit - 32);
}

var x = paraCelsius(77);

alert(x);
*/

/*
//Constante predefinida.
const listaItens = ["arroz", "feijão", "macarrão", "leite"];

alert(listaItens[0]);
*/

/*
//Constante a ser definida.
const lista = [];
lista[0] = "arroz";
lista[1] = "feijão";
lista[2] = "macarrão";
lista[3] = "leite";

const lista = new Array("arroz", "feijão", "macarrão", "leite");
*/
/*
const pessoa = ["Gustavo", "Ayala", 21];
// pessoa.push("Estudante") // --> ["Gustavo", "Ayala", 21, "Estudante"];
console.log(pessoa); // ["Gustavo", "Ayala", 21]
console.log(pessoa.length); // 3
console.log(pessoa[0]); // ["Gustavo"];
console.log(pessoa.sort()); // [21, "Ayala", "Gustavo"];
*/

/*
const pessoa = ["Gustavo", "Ayala", 21];
// pessoa.pop(); // Remove a última casa do vetor;
// pessoa.push("Estudante");
// pessoa.shift(); // Remove a primeira casa do vetor;
// pessoa.unshift("Betinense"); // Adiciona um item na primeira casa;
// pessoa.splice(1, 1, "Item adicionado 1"); // Posição - Deletar ou Não - O que deseja adicionar;
*/

/*
const lista1 = ["Arroz", "Feijão", "Leite", "Macarrão"];
const lista2 = ["Suco", "Refrigerante", "Carne"];

const superLista = lista1.concat(lista2);
*/
/*
const jogadores = ["Biro Biro", "Ribamar", "Pelé", "Maradona", "Neymar", "CR7"];
const craques = jogadores.slice(2, 6);
craques.reverse(); // Inverter o vetor;

document.getElementById("texto").innerHTML = craques.join(", ");
*/

const numeros = [40, 100, 1, 5, 25, 10];
/*
numeros.sort(function(a, b){
    return a - b;
});

document.getElementById("texto").innerHTML = numeros.join(", ")
*/

/*
function MaiorNumero(array) {
    return Math.max.apply(null, array);
}

function MenorNumero(array){
    return Math.min.apply(null, array);
}

document.getElementById("texto").innerHTML = MenorNumero(numeros);
*/

/*
const maior20 = numeros.filter(filtragem);

function filtragem(value, array){
    return value > 20;
}

document.getElementById("texto").innerHTML = maior20;
*/
