// Cada atividade terá a mesma função para ativar dentro do HTML, visualize tirando o formato de comentário (/* */);

/*
function activateWorkspace() {
    //Crie um algoritmo que armazene em um vetor a idade de 15 pessoas. Em seguida, informe a maior idade e a menor idade e a média das idades.

    const idades = [];
    let maiorIdade;
    let menorIdade;
    let soma = 0;
    let media;

    maiorIdade = 0;
    menorIdade = 0;

    for (let i = 0; i < 15; i++) {
        valores = parseInt(prompt("Digite a " + (i + 1) + "ª idade:"));
        idades.push(valores);
        soma += idades[i]

        if (i === 0) {
            maiorIdade = idades[i];
            menorIdade = idades[i];
        } else {
            if (idades[i] > maiorIdade) {
                maiorIdade = idades[i]
            } else {
                menorIdade = idades[i]
            }
        }

    }
    media = soma / idades.length

    alert("A maior idade do grupo é: " + maiorIdade + "\n" + "A menor idade do grupo é: " + menorIdade + "\n" + "A média de idade do grupo é: " + media);

}
*/
/*
function activateWorkspace() {
    // Receber do usuário uma lista de 20 nomes e idades e armazenar em dois vetores individuais.  
    // Por fim, informar o nome e a idade da pessoa mais idosa e da pessoa mais jovem.

    const nome = [];
    const idades = [];
    let maiorIdade;
    let menorIdade;

    for (let i = 0; i < 20; i++) {
        registro = prompt("Digite o nome da " + (i + 1) + "ª pessoa: ");
        nome.push(registro);

        valores = parseInt(prompt("Agora, digite a idade desta pessoa: "));
        idades.push(valores);

        if (i === 0) {
            maiorIdade = 0;
            menorIdade = 0;
        } else {
            if (idades[i] > maiorIdade) {
                maiorIdade = i
            } else {
                menorIdade = i
            }
        }
    }

    alert("A idade mais nova do grupo pertence a (ao) " + nome[menorIdade] + " com: " + idades[menorIdade] + " anos." + "\n" + "A idade mais velha do grupo pertence a (ao) " + nome[maiorIdade] + " com: " + idades[maiorIdade] + " anos.");
}
*/
/*
function activateWorkspace(){
    //Crie um algoritmo que faça o preenchimento automático de um vetor de 50 posições com os números pares existentes entre 0 e 100.

    const numeros = [];
    let contador = 0;

    for (let i = 0; i < 50; i++){
        numeros[i] = contador
        contador+=2
        document.write(numeros[i]+ "<br>");
    }
}
*/
/*
function activateWorkspace() {
    //Crie um algoritmo que faça o preenchimento automático de um vetor de 20 posições com os primeiros 20 múltiplos de 3.

    const numeros = [];
    let contador = 0;

    for (let i = 0; i < 20; i++) {
        numeros[i] = contador
        contador += 3
        document.write(numeros[i] + "<br>");
    }
}
*/
/*
function activateWorkspace() {
    //Faça um algoritmo para receber do usuário 10 nomes de postos de gasolina e os preços da gasolina em cada um deles. 
    // Depois mostre o nome dos postos que possuem o maior e o menor preço.

    const postosNomes = [];
    const preco = [];
    let maiorPreco;
    let menorPreco;

    for (let i = 0; i < 10; i++) {
        registro = prompt("Digite o nome do " + (i + 1) + "° posto: ");
        postosNomes.push(registro)

        valores = parseFloat(prompt("Agora digite o valor do preço da gasolina deste posto: "));
        preco.push(valores);

        if (i === 0) {
            maiorPreco = 0;
            menorPreco = 0;
        } else {
            if (preco[i] > maiorPreco) {
                maiorPreco = i
            } else {
                menorPreco = i
            }
        }
    }

    alert("O posto " + postosNomes[maiorPreco] + " tem o maior preço de gasolina: " + preco[maiorPreco] + " R$ " + "\n" + "O posto " + postosNomes[menorPreco] + " tem o menor preço de gasolina: " + preco[menorPreco] + " R$")

}
*/
/*
function activateWorkspace() {
    //Crie vetor P e um vetor I com cada um tendo 10 posições. 
    // Leia do usuário uma sequência de 30 valores. Se o valor lido for par, insira o valor no vetor P. 
    // Se o valor lido for ímpar, insira o valor no vetor I. 
    // Se algum dos vetores for completamente preenchido, 
    // volte à primeira posição e vá substituindo os valores já existentes pelos novos. 
    // Ao final, exiba o conteúdo final dos vetores.

    const vetorP = new Array(10);
    const vetorI = new Array(10);
    let contadorP = 0;
    let contadorI = 0;

    for (let i = 0; i < 30; i++) {
        valor = parseInt(prompt("Digite um valor inteiro: "));;

        if (valores % 2 == 0) {
            vetorP[contadorP % 10] = valor;
            contadorP++;
        } else {
            vetorI[contadorI % 10] = valor;
            contadorI++;
        }
    }

    alert("Vetor P (Pares): " + vetorP.join(", ") + "\nVetor I (Ímpares): " + vetorI.join(", "));
}
*/
/*
function activateWorkspace() {
    // Escreva um algoritmo que leia dois vetores de inteiros de 12 posições e calcule a interseção (valores em comum) entre os valores dos dois vetores. 
    // Armazene estes valores em um novo vetor e exiba o resultado.

    const vetorA = [];
    const vetorB = [];
    const intersecao = [];

    for (let i = 0; i < 12; i++) {
        vetorA.push(parseInt(prompt("Digite o " + (i + 1) + "º valor para o primeiro vetor:")));
    }

    for (let i = 0; i < 12; i++) {
        vetorB.push(parseInt(prompt("Digite o " + (i + 1) + "º valor para o segundo vetor:")));
    }

    for (let i = 0; i < 12; i++) {
        for (let j = 0; j < 12; j++) {
            if (vetorA[i] === vetorB[j]) {
                if (!intersecao.includes(vetorA[i])) {
                    intersecao.push(vetorA[i]);
                }
            }
        }
    }

    if (intersecao.length > 0) {
        alert("Valores em comum (Interseção): " + intersecao.join(", "));
    } else {
        alert("Não existem valores em comum entre os dois vetores.");
    }
}
*/
/*
function activateWorkspace() {
    //Faça um algoritmo que leia um vetor de 50 posições de números. Em seguida, leia um número inteiro. 
    // Se o número lido for zero, termine o algoritmo. 
    // Se o código for 1, mostre o vetor na ordem como ele foi lido. 
    // Se o código for 2, mostre o vetor na ordem inversa, do último elemento até o primeiro.

    const numeros = [];

    for (let i = 0; i < 50; i++) {
        valores = parseInt(prompt("Digite o valor da " + (i + 1) + "ª posição do vetor: "));
        numeros.push(valores);
    }

    let opcao = parseInt(prompt("Escolha uma forma de visualizar este vetor. \n" + "0 - Não Visualar / Encerrar o Programa \n" + "1 - Normal \n" + "2 - Invertido."));

    switch (opcao) {
        case 0:
            alert("Programa encerrado!");
            break;
        case 1:
            for (let i = 0; i < 50; i++) {
                document.write(numeros[i] + "  ")
            }
            break;
        case 2:
            for (let i = 49; i >= 0; i--) {
                document.write(numeros[i] + " ")
            }
            break;
        default:
            alert("Erro! Algarismo inserido fora do parâmetro.");
    }
}
*/
/*
function activateWorkspace() {
    //Crie um algoritmo que armazene em um vetor os 20 primeiros números primos. 
    // Em seguida, exiba o conteúdo do vetor.

    const primos = [];
    let numero = 2;

    while (primos.length < 20) {
        let divider = 0;
        for (let i = 1; i <= numero; i++) {
            if (numero % i === 0) {
                divider++;
            }
        }

        if (divider === 2) {
            primos.push(numero);
        }
        numero++;
    }
    alert("Os 20 primeiros números primos são:\n" + primos.join(" "));
}
*/
/*
function activateWorkspace() {
    // Crie um algoritmo que preencha um vetor de 10 posições com valores distintos informados pelo usuário. 
    // Caso o usuário digite um valor que já foi informado anteriormente, o seu algoritmo não deve permitir que o valor seja reinserido no vetor e deve pedir que o usuário informe um outro valor.

    const numeros = [];

    while (numeros.length < 10) {
        let valor = parseInt(prompt("Digite o valor para a " + (numeros.length + 1) + "ª posição do vetor:"));

        if (numeros.includes(valor)) {
            alert("Este valor já foi inserido! Por favor, digite outro valor.");
        } else {
            numeros.push(valor);
        }
    }

    document.write(numeros.join(" "));
}
*/
/*
function activateWorkspace() {
    //Leia um vetor de 15 posições e, depois leia dois valores X e Y quaisquer correspondentes a duas posições no vetor. 
    // Em seguida, crie um novo vetor de 5 posições onde o conteúdo desse novo vetor deve ser: 
    // Soma: X + Y;
    // Subtração: X - Y;
    // Multiplicação: X * Y; 
    // Divisão: X / Y;
    // Potência: X ^ Y.

    const vetor1 = [];
    const vetor2 = new Array(5);

    for (let i = 0; i < 15; i++) {
        valores = parseInt(prompt("Digire o " + (i + 1) + "º valor para o vetor: "));
        vetor1.push(valores);
    }

    let x = parseInt(prompt("Digite o índice X (entre 0 a 15): "));
    let y = parseInt(prompt("Digite a índice Y (entre 0 a 15): "));

    if (x < 0 || x > 15) {
       x = parseInt(prompt("Posição inválida! Digite uma posição entre 0 a 15: "));
    }

    if (y < 0 || y > 15) {
       y = parseInt(prompt("Posição inválida! Digite uma posição entre 0 a 15: "));
    }

    vetor2[0] = vetor1[x] + vetor1[y];
    vetor2[1] = vetor1[x] - vetor1[y];
    vetor2[2] = vetor1[x] * vetor1[y];
    vetor2[3] = vetor1[x] / vetor1[y];
    vetor2[4] = Math.pow(vetor1[x], vetor1[y]);

    alert("Soma: "+ vetor2[0] + "\n" + "Subtração: "+ vetor2[1] + "\n" + "Multiplicação: "+ vetor2[2] + "\n" + "Divisão: "+ vetor2[3] + "\n" + "Potência: "+ vetor2[4]);
}
*/
/*
function activateWorkspace() {
    // Crie um algoritmo que armazene em um vetor os 20 primeiros termos da sequência de Fibonacci. 
    // A sequência de Fibonacci é formada da seguinte forma: 
    // O primeiro elemento é 0; 
    // O segundo elemento da sequência é 1. 
    // Do terceiro elemento em diante, o termo é calculado a partir da soma dos dois elementos anteriores. 

    const fibonacci = new Array(20);
    let firstElement = 0;
    let secondElement = 1;
    let continuation;

    for (let i = 0; i < 20; i++) {
        fibonacci[i] = firstElement
        continuation = firstElement + secondElement
        firstElement = secondElement
        secondElement = continuation
    }

    for (let i = 0; i < 20; i++) {
        document.write(fibonacci[i] + " ");
    }
}
*/
/*
function activateWorkspace() {
    //Escreva um algoritmo que leia um vetor de 20 posições de caracter e um vetor de 20 posições de números reais. 
    // O primeiro vetor deve ser referente aos alunos em uma sala de aula. 
    // O segundo vetor é referente à média desses em uma determinada disciplina. 
    // Preencha os 2 vetores com dados e, em seguida, informe uma lista contendo o nome dos alunos que ficaram reprovados (o aluno está reprovado se sua média é menor do que 6.0).

    const alunos = [];
    const media = [];
    let Reprovation = false;

    for (let i = 0; i < 20; i++) {
        registro = prompt("Digite o nome do aluno(a) na posição " + i + ": ");
        alunos.push(registro);

        valores = parseFloat(prompt("Digite a media deste aluno(a): "));
        media.push(valores);
    }

    document.write("-------------------------" + " <br> " + "Lista de alunos reprovados" + " <br> " + "-------------------------" + " <br> ");

    for (let i = 0; i < 20; i++) {
        if (media[i] < 6.0) {
            document.write("Posição " + i + " - " + alunos[i] + " | " + " Média: " + media[i] + "</br>");
            Reprovation = true;
        }
    }

    document.write("-------------------------");

}
*/
/*
function activateWorkspace(){
    //Escreva um algoritmo que leia um vetor de caracteres de 10 posições, referente ao gabarito de uma prova objetiva. 
    // Os valores possíveis para cada elemento variam entre “a”, “b”, “c” e “d”. 
    // Em seguida, leia um outro vetor de caracteres, também de 10 posições, referente às respostas da prova de um aluno. 
    // Por fim, compare as respostas dadas pelo aluno com as que constam no gabarito e informe quantos pontos o aluno fez.

    const opcao = [];
    const gabarito = [];
    let PontuacaoFinal = 0;

    for (let i = 0; i < 10; i++){
        questoesMarcadas = prompt("Coloque a alternativa marcada pelo(a) aluno(a) na questão " + i + ": ");
        opcao.push(questoesMarcadas);

        questoesCorretas = prompt("Agora, coloque a alternativa correta (incluindo caso de acerto): ");
        gabarito.push(questoesMarcadas);

        if(questoesMarcadas === questoesCorretas){
            PontuacaoFinal++
        }
    }

    alert("O(A) aluno(a) acertou "+ PontuacaoFinal + " de 10 questões.")
}
*/
/*
function activateWorkspace() {
    //Em uma clínica médica os pacientes são atendidos por hora marcada. São 8 vagas por dia (de 1h da tarde às 8h da noite). Crie um algoritmo que simule o sistema de marcação de horário. O sistema deve possuir 4 opções seguintes:
    // AGENDAR: o sistema solicita o nome do paciente e o horário que ele deseja marcar a consulta. Se o horário já estiver ocupado, uma mensagem de erro deve ser informada.
    // VERIFICAR HORÁRIO: Dado o horário da consulta, o sistema deve informar qual paciente está agendado para esse horário ou então informar que o horário está livre, se for esse o caso.
    // VERIFICAR PACIENTE: Dado o nome do paciente, o sistema deve informar a hora da sua consulta, ou uma mensagem dizendo que não há consulta marcada para esse paciente.
    // SAIR: encerrar o programa.
    const agenda = new Array(8).fill(null);
    let opcao = 0;

    do {
        opcao = parseInt(prompt("=== SISTEMA DE AGENDAMENTO DE CONSULTAS ===\n" + "1 - Agendar consulta\n" + "2 - Verificar horário\n" + "3 - Verificar paciente\n" + "4 - Sair\n" + "Escolha uma opção (1 a 4):"));

        switch (opcao) {
            case 1: {
                let nome = prompt("Digite o nome do paciente:");
                let hora = parseInt(prompt("Digite o horário do agendamento (entre 13 e 20):"));
                let idx = hora - 13;

                if (isNaN(hora) || hora < 13 || hora > 20) {
                    alert("Horário inválido! O atendimento funciona das 13h às 20h.");
                } else if (agenda[idx] !== null) {
                    alert("ERRO: O horário das " + hora + "h já está ocupado por " + agenda[idx] + "!");
                } else {
                    agenda[idx] = nome;
                    alert("Sucesso: Consulta de " + nome + " agendada para as " + hora + "h!");
                }
                break;
            }

            case 2: {
                let hora = parseInt(prompt("Qual horário deseja verificar? (13 a 20):"));
                let idx = hora - 13;

                if (isNaN(hora) || hora < 13 || hora > 20) {
                    alert("Horário inválido! Digite um valor entre 13 e 20.");
                } else if (agenda[idx] === null) {
                    alert("O horário das " + hora + "h está LIVRE.");
                } else {
                    alert("O horário das " + hora + "h está reservado para: " + agenda[idx]);
                }
                break;
            }

            case 3: {
                let nomeBusca = prompt("Digite o nome do paciente para buscar:");
                let encontrado = false;

                for (let i = 0; i < 8; i++) {
                    if (agenda[i] !== null && agenda[i].toLowerCase() === nomeBusca.toLowerCase()) {
                        let horaAtendimento = i + 13;
                        alert("O paciente " + agenda[i] + " tem consulta marcada às " + horaAtendimento + "h.");
                        encontrado = true;
                        break;
                    }
                }

                if (!encontrado) {
                    alert("Não há consulta marcada para o(a) paciente: " + nomeBusca);
                }
                break;
            }

            case 4:
                alert("Finalizando operação!");
                break;

            default:
                alert("Opção inválida! Escolha um número de 1 a 4.");
        }

    } while (opcao !== 4);

}
*/
