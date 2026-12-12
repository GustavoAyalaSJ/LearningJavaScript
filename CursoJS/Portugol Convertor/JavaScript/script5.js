function EntrevistaTV() {
    let total_audiencia = 0;
    let audiencia4 = 0;
    let audiencia5 = 0;
    let audiencia7 = 0;
    let audiencia12 = 0;

    while (true) {
        let canal = parseInt(prompt("Digite o número de um canal (4, 5, 7 ou 12) ou 0 para sair: "));
        if (canal === 0) {
            break;
        }

        let pessoas = parseInt(prompt("Digite o número de pessoas que assistem: "));
        total_audiencia += pessoas;

        if (canal === 4) {
            audiencia4 += pessoas;
        } else if (canal === 5) {
            audiencia5 += pessoas;
        } else if (canal === 7) {
            audiencia7 += pessoas;
        } else if (canal === 12) {
            audiencia12 += pessoas;
        } else {
            alert("Canal inválido! Digite apenas 4, 5, 7 ou 12.");
        }
    }

    if (total_audiencia > 0) {
        let p4 = (audiencia4 * 100) / total_audiencia;
        let p5 = (audiencia5 * 100) / total_audiencia;
        let p7 = (audiencia7 * 100) / total_audiencia;
        let p12 = (audiencia12 * 100) / total_audiencia;

        alert(
            "Porcentagens da pesquisa de audiência:\n" +
            "Canal 4: " + p4.toFixed(2) + "%\n" +
            "Canal 5: " + p5.toFixed(2) + "%\n" +
            "Canal 7: " + p7.toFixed(2) + "%\n" +
            "Canal 12: " + p12.toFixed(2) + "%\n"
        );
    }
}
