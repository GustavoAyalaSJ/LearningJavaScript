function alterarCredenciais() {
    const registerName = document.getElementById("nome-usuario");
    const statusNow = document.getElementById("status-usuario");

    const novoNome = prompt("Digite o nome que deseja alterar:");
    if (novoNome !== null && novoNome.trim() !== "") {
        registerName.textContent = novoNome.trim();
    }

    const opcao = parseInt(prompt("Alteração de Status\n1. Disponível\n2. Ocupado\n3. Offline"));

    switch (opcao) {
        case 1:
            statusNow.textContent = "Disponível";
            break;
        case 2:
            statusNow.textContent = "Ocupado";
            break;
        case 3:
            statusNow.textContent = "Offline";
            break;
        default:
            alert("Escolha fora do parâmetro, encerrando alteração de credenciais.");
    }
}