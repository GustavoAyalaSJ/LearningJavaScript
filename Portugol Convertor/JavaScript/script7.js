function escolaNotas() {
    let somaNotas = 0;
    let reprovFreq = 0;
    let reprovados = 0;
    let maiorNota = 0;
    let menorNota = 100;

    for (let i = 1; i <= 100; i++) {
        let matricula = parseInt(prompt("Digite o n.º de matrícula do aluno " + i + ": "));
        let nota1 = parseFloat(prompt("Digite a primeira nota do aluno " + i + ": "));
        let nota2 = parseFloat(prompt("Digite a segunda nota do aluno " + i + ": "));
        let nota3 = parseFloat(prompt("Digite a terceira nota do aluno " + i + ": "));
        let frequencia = parseFloat(prompt("Digite a frequência que o aluno " + i + " compareceu às aulas: "));

        let notaFinal = nota1 + nota2 + nota3;
        somaNotas += notaFinal;

        if (notaFinal > maiorNota) {
            maiorNota = notaFinal;
        }
        if (notaFinal < menorNota) {
            menorNota = notaFinal;
        }

        if (notaFinal >= 60 && frequencia >= 40) {
            alert(matricula + " | " + frequencia + "% | " + notaFinal + " | APROVADO\n");
        } else {
            alert(matricula + " | " + frequencia + "% | " + notaFinal + " | REPROVADO\n");
            reprovados++;
        }

        if (frequencia < 40) {
            reprovFreq++;
        }
    }

    let media = somaNotas / 100;
    let porcentagemRF = (reprovFreq / 100.0) * 100;

    alert(
        "\n --- Estatística da Turma --- \n" +
        "Maior nota da turma: " + maiorNota + "\n" +
        "Menor nota da turma: " + menorNota + "\n" +
        "Nota média da turma: " + media.toFixed(2) + "\n" +
        "Total de alunos reprovados: " + reprovados + "\n" +
        "Porcentagem de alunos reprovados por frequência: " + porcentagemRF.toFixed(2) + "%\n"
    );
}
