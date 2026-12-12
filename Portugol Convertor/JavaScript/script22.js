function listaGeneroVetor() {
    let nome = [];
    let sexo = [];

    for (let i = 0; i < 10; i++) {
        nome[i] = prompt("Digite o nome da " + (i + 1) + "ª pessoa: ");
        sexo[i] = prompt("Agora coloque o sexo (M para Masculino e F para Feminino): ");
    }

    let listaMulheres = "Lista de Mulheres:\n";
    let listaHomens = "Lista de Homens:\n";

    for (let i = 0; i < 10; i++) {
        if (sexo[i].toUpperCase() === 'F') {
            listaMulheres += nome[i] + "\n";
        } else if (sexo[i].toUpperCase() === 'M') {
            listaHomens += nome[i] + "\n";
        }
    }

    alert(listaMulheres + "\n" + listaHomens);
}
