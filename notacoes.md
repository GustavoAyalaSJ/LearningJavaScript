# Lógica da Programação - Java Script #

Neste documento estará anotado todas as minhas descobertas e treinamentos para dominar (parcialmente) a linguagem de programação client-side, Java Script, através do estudo da lógica da programação.

**Tipos de Dados:**

- `String:` Para tipos de texto ou caracteres;
- `Integer / Int:` Para armazenar dados do tipo número inteiro.
- `Float:` Para armazenas dados do tipo número decimal.
- `Boolean:` Dados do tipo verdadeiro `true` ou falso `false`.

Para gerar uma caixinha para mostrar os dados finais ao usuário, utiliza-se `alert()` ou caso gerar uma caixinha para o usuário inserir usuário, utiliza-se `prompt()`.

> Nota: Strings precisam ser declaradas utilizando aspas simples ou aspas duplas.

**Uso do Prompt:**

- `prompt():` Comumente utilizado para textos ou caracteres, mas podem ser utilizados em Integer ou Floats (entretanto, serão convertidos para tipo Text);
- `prompt(parseInt()):` Utilizado apenas para números inteiros;
- `prompt(parseFloat()):` Utilizado apenas para números decimais.

# #

## Variável e Operadores:
Uma variável é um espaço que será armazenado no código para um valor especifico ou um tipo de dado especifico, como foi mostrado no **Tipos de Dados**;

- **Regras para definição de variáveis:**
- **var:** É um escopo que ira alterar o seu valor, conforme atribuido a sua linha, permitindo redeclaração e reatribuição;

- **const:** Não permite redeclaração e reatribuição, o seu valor de atribuição é permanente;

- **let:** Tem seu valor definido, mas pode ser reatribuido dentro de um código (sofrer mudanças), mas não pode ser redeclarado dentro do código.

> Nota:  Variáveis não podem ser definidas com números na frente do nome da variável, como `5fotos` ou com caracteres especiais, com a execeção do **@ ou _**.

<br>

> Nota²: Variáveis não podem se repetir dentro de um código.

**Operadores Aritméticos:** Diferente da Matemática convencional, dentro da programação, alguns operadores matemáticos são interpretados de forma diferentes:

- `+` - Soma;
- `-` - Subtração;
- `*` - Multiplicação: Diferente do `x` convencional da Matemática, na programação é utilizado o asterico para definir operações de multiplicação.
- `/` - Divisão;
- `%` - Resto de Divisão: O que sobra de uma divisão;
- `**` - Diferente da matemática convencional, este símbolo é utilizado para exponenciação de valor X com valor Y, não utiliza-se `1¹, 1² ou 1³`.
- `%==` - Analisar se o número é par ou ímpar.

**Operadores de Atribuição:** Servem para definir ou atualizar o valor dentro de uma variável.

- `=` - Atribuir os valores para a variável.

**Ex:** `let x = 10`

- `+=` - Atribui um valor definido na variável a ele mesmo, mais um outro valor, muito utilizado em contadores;

**Ex:** `x += y` == `x = x + y` (Ambos exemplos dão o mesmo valor, sendo o primeiro, uma forma resumida de fazer o segundo.)

- `++` - Ele soma um valor de uma variável e atribui este valor.

**Ex:** Contador++ > 0 = 0 + 1 > 1 = 1 + 1 > 2 = 2 + 1....

> **Nota:** Está regra de atribuição se aplica aos demais operadores aritméticos.

<br>

> **Nota²:** O sinal de **+** também é utilizado para concatenar dois tipos de variáveis ou textos. 

**Ex:**
<br>
var nome = "Marcos";
<br>
var sobrenome = "Xavier";

alert(nome + sobrenome); --> `Marcos Xavier`

**Operadores de Comparação:** Eles analisam os valores em true ou false durante a entrada de probabilidade de eventos:

- `>` - Maior que...
- `<` - Menor que...
- `>=` - Maior ou igual a...
- `<=` - Menor ou igual a...
- `==` - Igualdade
- `!=` - Diferente de...

> Nota: Os simbolos de Igualdade e Diferença servem para analisar entre valores e tipos. Como mostra abaixo:

- `==` - Os valores são iguais?
- `!=` - Os valores são diferentes?
- `===` - Os valores **E** os tipos são iguais?
- `!==` - Os valores **E** os tipos são diferentes?

**Operadores Lógicos:** Testam se ambas as condições no código são `true` ou `false`

- `&& (E)` - Todas as condições precisam ser verdadeiras.
- `|| (OU)` - Pelo menos, uma condição verdadeira.

## Laços Estruturais

**Estruturas condicionais:** Similar ao perguntar se um valor ou variável está cumprindo um requisito e dar respostas diferentes. Utilizando **if, else if, else e switch-case.**

var numero = 1

if (numero == 1) {
    <br>
    alert(true);
    <br>
} else {
    <br>
    alert(false);
    <br>
}

- `Switch-case:` O switch-case é diferente do if e else, afinal ele examina o valor digitado pelo usuário e osberva se o valor corresponde a um `case` em sua estrutura, se sim, um bloco de código será executado. Se não, ele vai cair em uma mensagem `default`;

**Estruturas de Repetição:** Executam um bloco de código de forma automática.

- `While:` Executa o código, caso a condição da variável for verdadeira;
- `Do - While:` Executa o mesmo código repetidamente até que a condição for verdade;

**Ex:** do {
    <br>
    opcao = prompt(parseInt(Digite um número (0 = finaliza operação):));
    <br>
} while (opcao != 0)

- `For:` Uma versão simplificada do **Do - While** onde abriga em uma única linha: indice inical, valor do looping, incremento (ou decremento);

**Ex:** for (let i = 0; i < 10; i++);

> Nota: O uso incorreto do `For` pode levar ao travamento do navegador ou editor de código que esteja usando. 

# #

## Arrays (Vetores)

Arrays é um elemento de agrupamento bidimensional em apenas uma variável, servindo para trocar elementos ou guardar informações. Podendo ter itens de qualquer tipo de dados, agrupado por um indice.

**Ex:** var lista = ["pao", "leite", "biscoito"];

> Nota: Um array sempre se inicia pelo valor **0** que é referente a **1**;

- **Comandos de array em Java Script:**

- `push():` Adiciona um item ao final do array;
- `pop():` Remove o último item do array;
- `shift():` Remove o primeiro item do array;
- `sort():` Ordena o vetor em ordem crescente;
- `map():` Cria um novo array com o resultado da aplicação de uma função sobre cada elemento;
- `filter():` Cria um novo array contendo apenas os elementos que passam em um teste / condição.

## Matrizes

Matrizes, conhecido como arrays multi dimensionais é um lista de vetores que são organizados em colunas e linhas, dependendo do tamanho da matriz.

**Ex:** Uma matriz de **3x3**

[A, B, C],
<br>
[D, E, F],
<br>
[G, H, I]

> Nota: Para gerar uma matriz utilizando Java Script, utilizando o método `for`, o primeiro indice da Matriz terá que inicializar um novo vetor para a linha atual.

for (let i = 0; i < 3; i++) {
    <br>
    matriz[i] = [];
    <br>
    for (let j = 0; j < colunas; j++) {
        <br>
// restante do código... 
        <br>
    }
    <br>
}

## Funções

Funções é uma escopo de código que pode ser reutilizada ao longo do programa, podendo ser declarada apenas uma vez e chamada utilizando um comando dentro do Java Script e no HTML (dependendo da aplicação que será utilizada);

**Ex:** Criar uma função para dizer apenas 'Hello World' no console.

function sayHello(){
    <br>
    console.log("Hello World!");
    <br>
}
<br>

sayHello();

> Nota: Parâmetro é a primeira parte que você define em uma função, enquanto no final é o argumento de variável que está função terá que adicionar.

**Ex:** Função com nome.

function sayUsername(username){
    <br>
    console.log("Your name is: "+ username);
    <br>
}
<br>

sayUsername("Pedro");

> O comando `return` é utilizado para devolver o valor de uma função (este método também é utilizado em .map() em vetores).

function multiply(x, y){
    <br>
    return x * y;
    <br>
}
<br>

console.log(multiply(3, 3));

- **Diferença de Escopo Global e Local:**

`Local:` É um variável que pode ser declarada com mesmo nome, porém em funções diferentes, não podendo ser redeclarada dentro da mesma função.

function isNumber(){
    <br>
    let x = 1;
    <br>
    console.log(x);
    <br>
}
<br>
function isNumberAgain(){
    <br>
    let x = 2;
    <br>
    console.log(x);
    <br>
}

isNumber();
isNumberAgain();

`Escopo Global:` É uma variável que se localiza fora de uma função que só pode ser declarada uma vez e pode ser reconhecida por todas as linhas de código para executar uma mesma tarefa.

let x = 3;

function registerNumber(){
    console.log(x)
}

function registerSameNumber(){
    console.log(x)
}

registerNumber();
registerSameNumber();
