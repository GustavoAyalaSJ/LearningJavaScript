function CursoPorCandidato() {
    let candidatosTotal = 0;
    let maior_nCandidatos = 0;
    let maior_icpv = 0;

    while (true) {
        let codigo = parseInt(prompt("Digite o código do curso (0 para sair): "));
        if (codigo === 0) {
            break;
        }

        let nVagas = parseInt(prompt("Digite o número de vagas: "));
        let ncandidatosM = parseInt(prompt("Digite a quantidade de candidatos do sexo masculino: "));
        let ncandidatosF = parseInt(prompt("Digite a quantidade de candidatos do sexo feminino: "));

        candidatosTotal += ncandidatosM + ncandidatosF;

        let ncv = (nVagas > 0) ? (ncandidatosM + ncandidatosF) / nVagas : 0;
        let pcf = (ncandidatosF * 100.0) / (ncandidatosM + ncandidatosF);

        alert(
            "\nCurso: n.º " + codigo +
            "\nCandidatos por vaga: " + ncv.toFixed(2) +
            "\nPorcentagem de candidatos do sexo feminino: " + pcf.toFixed(2) + "%\n"
        );

        if (ncv > maior_icpv) {
            maior_icpv = ncv;
            maior_nCandidatos = codigo;
        }
    }

    alert(
        "\nTotal de candidatos: " + candidatosTotal +
        "\nCurso com maior concorrência: " + maior_nCandidatos +
        " - " + maior_icpv.toFixed(2) + " candidatos por vaga."
    );
}
