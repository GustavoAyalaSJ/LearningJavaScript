// Cada atividade terá a mesma função para ativar dentro do HTML, visualize tirando o formato de comentário (/* */);

/*
function activateWorkspace() {
    //Ler um número indeterminado de idades de um indivíduo, não contendo valores igual a zero. 
    //Calcule e escreva a idade média deste grupo.

    var media = 0;
    var contadorMedia = 0;
    var contador = 0;

    do {
        var idade = parseInt(prompt("Digite uma idade: "));
        contador += idade;
        contadorMedia++
    } while (idade != 0);

    if(idade == 0){
        media = contador / contadorMedia;
        alert("A média de idades do grupo é: "+ media);
    }
}
*/

/*
function activateWorkspace() {
    //Faça um algoritmo que calcule a altura e quantidade de 50 pessoas e escrevendo como resultado: 
    // A maior e menor altura do grupo, a média de altura das mulheres e número de homens.

    var contadorHomens = 0;
    let contadorMulheres = 0;
    let somaAlturaMulheres = 0;
    var maiorAltura, menorAltura;
    var i

    maiorAltura = 0;
    menorAltura = 0;

    for (i = 0; i < 5; i++) {
        var altura = parseFloat(prompt("Digite a sua altura: "));
        var opcaoSexo = prompt("Qual é o seu sexo? (M - Masculino / F = Feminino").toUpperCase();

        if (i === 0) {
            maiorAltura = altura;
            menorAltura = altura;
        } else {
            if (altura > maiorAltura) maiorAltura = altura;
            if (altura < menorAltura) menorAltura = altura;
        }

        switch (opcaoSexo) {
            case "M":
                contadorHomens++;
                break;
            case "F":
                somaAlturaMulheres += altura;
                contadorMulheres++;
                break;
            default:
                alert("Erro! Sexo não definido.");
                i--;
                break;

        }

    }

    let mediaAlturaMulheres = contadorMulheres > 0 ? (somaAlturaMulheres / contadorMulheres) : 0;

    alert("A maior altura do grupo é: " + maiorAltura + "\n" + "A menor altura do grupo é: " + menorAltura + "\n" + "A quantidade de homens no grupo é: " + contadorHomens + " \n" + "A altura média das mulheres é: " + mediaAlturaMulheres);
}
*/

/*
function activateWorkspace() {
    // A conversão de graus Fahrenheit para Centígrado é obtida por:
    // C = 5 * (F - 32) / 9
    // Calcule e escreva uma tabela de conversão de Fahrenheit para Celsius de 50 a 150 de 1 em 1.
    
    var fahrenheit;
    var celsius;

    for (fahrenheit = 50.0; fahrenheit <= 150.0; fahrenheit++){
        celsius = 5 * (fahrenheit - 32) / 9;
        document.write(fahrenheit + " °F"  + " " + celsius + " °C" + "<br>");
    }
}
*/
/*
function activateWorkspace() {
    //Faça um levantamento de lucro das mercadorias. Utilizando uma linha para cada mercadoria com o nome, preço de compra e preço de venda das mesmas. 
    // Faça um algoritmo que determine e escreva quantas mercadorias proporcionam:
    // a) lucro menor que 10% ;
    // b) lucro entre 10% e 20% ;
    // c) lucro maior que 20% .
    // Determine e escreva o valor total de compra e de venda de todas as mercadorias, assim como o lucro total.

    var lucroMenor10 = 0;
    var lucroEntre10e20 = 0;
    var lucroMaior20 = 0;
    var lucro = 0
    var totalCompra = 0;
    var totalVenda = 0;
    var lucroTotal = 0;

    var quantidadeMercadorias = parseInt(prompt("Quanto é a quantidade de mercadorias em um estoque: "));
    var i, nome

    for (i = 0; i < quantidadeMercadorias; i++){
        nome = prompt("Digite o nome de uma mercadoria: ");
        var precoCompra = parseFloat(prompt("Digite o valor de compra desta mercadoria: "));
        var precoVenda = parseFloat(prompt("Quantos foi o preço de vendas desta mercadoria: "));

        lucro = (precoVenda - precoCompra) / precoCompra
        lucroTotal = totalVenda - totalCompra
        totalCompra += precoCompra
        totalVenda += precoVenda

        if(lucro < 10){
           lucroMenor10++
        } else if (lucro >= 10 && lucro <= 20){
            lucroEntre10e20++
        } else {
            lucroMaior20++
        }
    }

    document.write("<> Levantamento de compras e vendas <>" + "<br>" + "O valor total de compras: "+ totalCompra + "<br>" + "O valor total de vendas: "+ totalVenda + "<br>"+ "Vendas com lucro menor que 10%: "+ lucroMenor10 + "<br>" + "Vendas com lucro entre 10% e 20%: "+ lucroEntre10e20 + "<br>" + "Vendas com lucro maior que 20%: "+ lucroMaior20 + "<br>" + "Totalizando: "+ lucroTotal);
}
*/
/*
function activateWorkspace(){
    // Supondo que a população de um país (A) seja da ordem de 90 milhões de habitantes com uma taxa anual de crescimento de 3% 
    // A população de um país (B) seja,  aproximadamente,  200 milhões de habitantes com uma taxa anual de crescimento de 1,5%. 
    // Calcule e escreva o número de anos necessários para que a população do país (A) ultrapasse ou iguale a população do país (B).

    let paisA = 90000000;
    let paisB = 200000000;
    var anos = 0;

    do{
        paisA += paisA * 0.03;
        paisB += paisB * 0.015;
        anos++
    } while (paisA < paisB);

    alert("Levará aproximadamente "+ anos + " anos para que pais A ultrapasse o país B.")
}
*/
/*
function activateWorkspace(){
    // Um determinado material radioativo perde metade de sua massa a cada 50 segundos. 
    // Dada a massa inicial, em gramas, determine o tempo necessário para que essa massa se torne menor do que 0,5 grama. 
    // Escreva a massa inicial, a massa final e o tempo calculado em horas, minutos e segundos.

    var massaInicial = parseFloat(prompt("Digite a massa inicial deste material (em gramas): "));
    var massaFinal = 0;
    var horas = 0;
    var minutos = 0;
    var segundos = 0;
    var tempoInt = 0;

    massaFinal = massaInicial

    while(massaFinal >= 0.5){
        massaFinal /= 2;
        tempoInt += 50;
    }

    horas = tempoInt / 3600
    minutos = (tempoInt % 3600) / 60
    segundos = tempoInt % 60

    document.write("Massa Inicial: "+ massaInicial + "<br>" + "Massa Final: "+ massaFinal + "<br>" + "Com duração de: "+ horas + "horas, "+ minutos + " minutos, " + segundos + " segundos.")
}*/

/*
function activateWorkspace() {
    //Um professor precisa fazer um levantamento a respeito da ausência de alunos na primeira prova de programação para cada uma das 14 turmas existentes. 
    //Para cada turma é fornecido um conjunto de valores, sendo: o primeiro valor que correspondem a identificação da turma (A, B, C...) e a quantidade de alunos.
    //Para definir a situação são utilizados (A para ausente e P para presente), respectivamente. Faça um algoritmo que:
    //1 - Para cada turma, calcule a porcentagem de ausência e escreva a identificação da turma e a porcentagem calculada.
    //2 - determine e escreva quantas turmas tiveram porcentagem de ausência superior a 5%.

    var totalTurmas = 14;
    var identificadorTurma;
    var contadorAlunosMatriculados = 0;
    var contadorAusentes = 0;
    var superior5 = 0;
    var porcentagemAusentes = 0;
    var situacao, nome;
    var i, j;

    for (i = 0; i < totalTurmas; i++) {
        identificadorTurma = prompt("Digite o código de identificação da turma " + i + ": ");
        contadorAlunosMatriculados = parseInt(prompt("Digite a quantidade de alunos matriculados nesta turma: "));
        for (j = 0; j < contadorAlunosMatriculados; j++) {
            nome = prompt("Digite o nome do aluno (a) desta turma: ");
            situacao = prompt("Compareceu na prova de programação? (A para ausente e P para presente").toUpperCase();

            if(situacao == "A"){
                contadorAusentes++;
            }

        }

        if(contadorAlunosMatriculados > 0){
            porcentagemAusentes = contadorAusentes / contadorAlunosMatriculados * 10;
        }

        alert("A turma "+ identificadorTurma + " teve aproximadamente "+ porcentagemAusentes + " % de presença na prova.");

        if(porcentagemAusentes > 5){
            superior5++;
        }
    }
    document.write("A quantidade de turmas com presença superior a 5% são (ao todo): "+ superior5 + " turmas.");
}
*/

/*
function activateWorkspace() {
    //Uma certa firma fez uma pesquisa de mercado para saber se as pessoas gostaram ou não de um novo produto lançado no mercado. Para isso, forneceu o sexo do entrevistado e sua resposta (sim ou não). Sabendo-se que foram entrevistadas 2.000 pessoas, faça um algoritmo que calcule e escreva: 
    //a) o número de pessoas que responderam sim;
    //b) o número de pessoas que responderam não;
    //c) a porcentagem de pessoas do sexo feminino que responderam sim; 
    //d) a porcentagem de pessoas do sexo masculino que responderam não.

    var totalPessoas = 5;
    var contadorSim = 0;
    var contadorNao = 0;
    var psf = 0;
    var pnm = 0;
    var homensNao = 0;
    var mulheresSim = 0;
    var mulheresTotal = 0;
    var homensTotal = 0;
    var sexo;
    var resposta;
    var i;

    for (i = 0; i < totalPessoas; i++) {
        sexo = prompt("Digite o sexo do entrevistado (M para Masculino e F para Feminino): ").toUpperCase();
        resposta = prompt("Digite a resposta deste entrevistado(a) (S para Sim e N para Não): ").toUpperCase();

        if (sexo != "M" && sexo != "F") {
            alert("Sexo informado incorretamente.");
            i--;
            continue;
        }

        if (resposta != "S" && resposta != "N") {
            alert("Resposta inválida! Tente denovo.");
            i--;
            continue;
        }

        if (sexo == "M") {
            homensTotal++
            if(resposta == "N") homensNao++
        } else {
            mulheresTotal++
            if(resposta == "S") mulheresSim++
        }

        if (resposta == "S") {
            contadorSim++;
        } else {
            contadorNao++;
        }

        psf = (mulheresSim * 100) / mulheresTotal;
        pnm = (homensNao * 100) / homensTotal;
    }

    document.write("A quantidade de pessoas que responderam SIM: "+ contadorSim + "<br>" + "A quantidade de pessoas que responderam NÃO: "+ contadorNao + "<br>" + "A quantidade de mulheres que responderam SIM: "+ psf + " % " + "<br>" + "A quantidade de homens que responderam NÃO: " + pnm + " %. ");
}
*/
/*
function activateWorkspace() {
    // Uma pesquisa foi realizada para determinar o índice de mortalidade infantil em certo período. Faça um algoritmo que: 
    // 1 - Leia o número de crianças nascidas no período;
    // 2 - Leia, em seguida, um número indeterminado de linhas, contendo, cada uma, o sexo de uma criança morta (masculino, feminino) e o número de meses de vida da criança. 
    // 3 - Na última linha, não entrar no cálculo, os inputs com sexo com palavra "vazia". Então, imprima: 
    // a) porcentagem de crianças mortas no período;
    // b) a porcentagem de crianças do sexo masculino mortas no período;
    // c) a porcentagem de crianças que viveram 24 meses ou menos no período.

var totalNascidos = parseInt(prompt("Digite a quantidade de crianças nascidas: "));
    var totalMortalidade = 0;
    var mMortos = 0;
    var cMonth24 = 0;
    var porcentagemMortalidade = 0;
    var porcentagemMasculina = 0;
    var porcentagem24Meses = 0;

    if (totalNascidos == 0 || isNaN(totalNascidos)) {
        alert("Não houve nascidos válidos.");
        return;
    }

    var opcaoSexo;

    do {
        var sexo = prompt("Digite o sexo da criança (M/F) ou deixe VAZIO para sair:");

        if (sexo === null || sexo.trim() === "" || sexo.toUpperCase() === "V") {
            opcaoSexo = "V";
            break;
        }

        opcaoSexo = sexo.toUpperCase();

        var meses = parseInt(prompt("Digite a quantidade de meses de vida deste bebê: "));

        totalMortalidade++;

        if (opcaoSexo == "M") {
            mMortos++;
        }

        if (meses <= 24) {
            cMonth24++;
        }

    } while (opcaoSexo != "V");

    if (totalNascidos > 0) {
        porcentagemMortalidade = (totalMortalidade * 100) / totalNascidos;
        porcentagemMasculina = (mMortos * 100) / totalNascidos;
        porcentagem24Meses = (cMonth24 * 100) / totalNascidos;
    }

    document.write("A quantidade de crianças nascidas: " + totalNascidos + "<br>" + "Porcentagem de crianças mortas: " + porcentagemMortalidade + " % " + "<br>" + "Porcentagem de crianças mortas do sexo masculino: " + porcentagemMasculina + " % " + "<br>" + "Porcentagem de crianças que viveram até 24 meses: " + porcentagem24Meses + " % ");
}
*/
/*
function activateWorkspace() {
    //Uma pesquisa de audiência de canal de TV em várias casas de uma certa cidade, num determinado dia. 
    // Para cada casa visitada, é fornecido o número do canal (4,5,7,12) e o número de pessoas que o estavam assistindo naquela casa. 
    // Se a televisão estivesse desligada, nada era anotado, ou seja, esta casa não entrava na pesquisa. Faça um algoritmo que: 
    // 1 - leia um número indeterminado de dados, sendo que o flag corresponde ao número de canais igual a zero;
    // 2 - calcule a porcentagem de audiência para cada emissora; 
    // 3 - escreva o número do canal e a sua respectiva porcentagem.

    var contador4 = 0;
    var porcentagem4 = 0;
    var contador5 = 0;
    var porcentagem5 = 0;
    var contador7 = 0;
    var porcentagem7 = 0;
    var contador12 = 0;
    var porcentagem12 = 0;
    var total_audiencia = 0;

    do {
        var opcaoCanal = parseInt(prompt("Digite o número do canal em que o entrevistado assiste (4, 5, 7 ou 12) ou aperte 0 para finalizar: "));

        if (opcaoCanal == 0) {
            break;
        }

        var pessoas = parseInt(prompt("Digite quantas pessoas assistem este canal: "));

        total_audiencia += pessoas;

        switch (opcaoCanal) {
            case 4:
                contador4 += pessoas;
                break;
            case 5:
                contador5 += pessoas;
                break;
            case 7:
                contador7 += pessoas;
                break;
            case 12:
                contador12 += pessoas;
                break;

        }
    } while (opcaoCanal != 0);

    if (total_audiencia > 0) {
        porcentagem4 = (contador4 * 100) / total_audiencia;
        porcentagem5 = (contador5 * 100) / total_audiencia;
        porcentagem7 = (contador7 * 100) / total_audiencia;
        porcentagem12 = (contador12 * 100) / total_audiencia;
    }

    document.write("Porcentagens da pesquisa com audiência do canal:  " + "<br>" + "4: " + porcentagem4 + " % " + "<br>" + "5: " + porcentagem5 + " % " + "<br>" + "7: " + porcentagem7 + " % " + "<br>" + "12: " + porcentagem12 + " %");
}
*/
/*
function activateWorkspace() {
    // Uma universidade deseja fazer um levantamento a respeito de seu concurso vestibular.
    // Para cada curso é fornecido o seguinte conjunto de valores:
    // 1 - código do curso (A, B, C...);
    // 2 - número de vagas; 
    // 3 - número de candidatos do sexo masculino.
    // 4 - número de candidatos do sexo feminino;
    // Para finalizar a lógica, o código do curso  deve ser igual a zero. Faça um algoritmo que: 
    // a) calcule e escreva, para cada curso, o número de candidatos por vaga, a porcentagem de candidatos do sexo feminino (escreva também o código correspondente do curso);
    // b) determine o maior número de candidatos por vaga e escreva esse número juntamente com o código do curso correspondente (supor que não haja empate);
    // c) calcule e escreva o total de candidatos.

    var quantMasc = 0;
    var quantFem = 0;
    var totalGeral = 0;
    var maiorNcv = 0;
    var maiorIcpv = 0;
    var maiorConcorrencia = 0;
    var pcf = 0;
    var ncv = 0;

    do {
        var codCurso = parseInt(prompt("Digite o código do curso: "));
        var numVagas = parseInt(prompt("Digite a quantidade de vagas para este curso: "));
        var quantMasc = parseInt(prompt("Digite a quantidade de candidatos do sexo masculino: "));
        var quantFem = parseInt(prompt("Digite a quantidade de candidatos do sexo feminino: "));

        var totalCurso = quantMasc + quantFem;

        totalGeral += totalCurso;

        if (numVagas > 0) {
            ncv = totalCurso / numVagas
        } else {
            numVagas = 0
        }

        if (totalCurso > 0) {
            pcf = (quantF * 100) / totalCurso
        } else {
            numVagas = 0
        }

        alert("\nCurso: n° " + codCurso + " - con quantidade de candidatos por vagas de: " + ncv + "\n" + "Porcentagem de candidatos com sexo feminino: " + pcf);

        if(ncv > maiorNcv){
            maiorIcpv = ncv;
            maiorConcorrencia = codCurso;
        }

    } while (codCurso != 0);

    alert("\nTotal de candidatos: "+ totalGeral + "\n" + "Curso com maior concorrência: "+ maiorConcorrencia + " com cerca de " + maiorIcpv + " candidatos por vaga.")
}
*/